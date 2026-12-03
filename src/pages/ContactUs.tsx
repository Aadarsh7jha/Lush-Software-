import { useEffect, useRef, useCallback, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SEO } from '../components/SEO'
import { localBusinessSchema, breadcrumbSchema } from '../utils/seoSchemas'
import {
   trackFormStart,
   trackFormSubmit,
   trackContactFormConversion,
   trackLeadGenerated,
} from '../analytics'

gsap.registerPlugin(ScrollTrigger)

export function ContactUs() {
   const containerRef = useRef<HTMLDivElement>(null)
   const [searchParams] = useSearchParams()
   const planParam = searchParams.get('plan')
   const serviceParam = searchParams.get('service')
   const formStartedRef = useRef(false)
   const [isSubmitting, setIsSubmitting] = useState(false)
   const [submitSuccess, setSubmitSuccess] = useState(false)

   // ── Analytics: track form start on first field interaction
   const handleFormFocus = useCallback(() => {
      if (!formStartedRef.current) {
         formStartedRef.current = true
         trackFormStart({ form_name: 'contact', page_path: '/contact' })
      }
   }, [])

   // ── Analytics: track form submission
   const handleFormSubmit = useCallback(async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault()
      const form = e.currentTarget
      const selectedServices = Array.from(
         form.querySelectorAll<HTMLInputElement>('input[name="service"]:checked')
      ).map(el => el.value)

      // Track generic form submit
      trackFormSubmit({ form_name: 'contact', services: selectedServices })

      // Track as high-value contact form conversion
      trackContactFormConversion(selectedServices)

      // Track as lead generation event
      trackLeadGenerated({
         lead_source: 'contact_form',
         services: selectedServices,
         value: 0,
         currency: 'USD',
      })

      setIsSubmitting(true)
      const formData = new FormData(form)

      try {
         const response = await fetch(form.action, {
            method: form.method,
            body: formData,
         })
         const data = await response.json()
         if (data.success) {
            setSubmitSuccess(true)
            form.reset()
            setTimeout(() => setSubmitSuccess(false), 5000)
         }
      } catch (error) {
         console.error('Form submission error:', error)
      } finally {
         setIsSubmitting(false)
      }
   }, [])

   useEffect(() => {
      // Ensure scroll is at the top when navigating here
      window.scrollTo(0, 0)

      // GSAP Context for animations
      const ctx = gsap.context(() => {
         const tl = gsap.timeline()

         // 1. Badge Reveal
         tl.fromTo('.contact-header-badge',
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.1 }
         )

            // 2. Premium Text Reveal (Sliding up from masked wrappers)
            .fromTo('.contact-title-word',
               { y: 120, opacity: 0, rotateX: -15 },
               { y: 0, opacity: 1, rotateX: 0, duration: 1.2, stagger: 0.15, ease: 'expo.out' },
               "-=0.6"
            )

            // 3. SVG Path Drawing Animation
            .fromTo('.contact-title-word svg path',
               { strokeDasharray: 500, strokeDashoffset: 500 },
               { strokeDashoffset: 0, duration: 1.5, ease: 'power3.out', stagger: 0.2 },
               "-=0.8" // Overlaps with the text sliding up
            )

            // 4. Description Reveal
            .fromTo('.contact-header-desc',
               { y: 20, opacity: 0 },
               { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
               "-=1"
            )

         // Contact Boxes staggered entrance
         gsap.fromTo('.contact-box',
            { y: 80, opacity: 0, scale: 0.95 },
            {
               y: 0, opacity: 1, scale: 1, duration: 1.2, stagger: 0.2, ease: 'expo.out',
               scrollTrigger: {
                  trigger: '.contact-grid',
                  start: 'top 85%',
               }
            }
         )

         // Background shapes parallax
         gsap.to('.contact-floating-shape', {
            y: -100,
            rotation: 90,
            ease: 'none',
            scrollTrigger: {
               trigger: containerRef.current,
               start: 'top top',
               end: 'bottom top',
               scrub: 1
            }
         })
      }, containerRef)

      return () => ctx.revert()
   }, [])

   // --- NEW ADVANCED SUCCESS ANIMATION ---
   useEffect(() => {
      if (submitSuccess) {
         const ctx = gsap.context(() => {
            const tl = gsap.timeline();

            // 1. Fade in the main wrapper
            tl.fromTo('.success-message',
               { opacity: 0 },
               { opacity: 1, duration: 0.3 }
            )
               // 2. Elastic pop-in for the icon container
               .fromTo('.success-icon-box',
                  { scale: 0.3, opacity: 0, rotation: -45, y: 40 },
                  { scale: 1, opacity: 1, rotation: 0, y: 0, duration: 1, ease: 'back.out(2)' },
                  "-=0.1"
               )
               // 3. Draw the SVG line dynamically
               .fromTo('.success-svg polyline',
                  { strokeDasharray: 50, strokeDashoffset: 50 },
                  { strokeDashoffset: 0, duration: 0.8, ease: 'power3.out' },
                  "-=0.6"
               )
               // 4. Staggered slide up for the text
               .fromTo(['.success-heading', '.success-desc'],
                  { y: 30, opacity: 0 },
                  { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'expo.out' },
                  "-=0.6"
               )
               // 5. Add a smooth, continuous floating effect after the entrance
               .add(() => {
                  gsap.to('.success-icon-box', {
                     y: -8,
                     duration: 1.5,
                     repeat: -1,
                     yoyo: true,
                     ease: 'sine.inOut'
                  });
               });
         }, containerRef);

         return () => ctx.revert();
      }
   }, [submitSuccess])

   return (
      <main ref={containerRef} className="pt-24 pb-16 px-6 md:px-10 lg:px-16 max-w-[1400px] mx-auto min-h-screen relative overflow-hidden">
         <SEO
            title="Contact Us — Start Your Project with Lush Software Development"
            noTitleSuffix
            description="Ready to start your project? Contact Lush Software Development — a premium digital agency in New Delhi. Fill in the form or reach us directly to hire a web designer."
            path="/contact"
            keywords="hire web designer Delhi, web design consultation New Delhi, contact Lush Software Development, digital agency contact"
            dateModified="2026-05-19"
            jsonLd={[
               localBusinessSchema(),
               breadcrumbSchema([
                  { name: 'Home', path: '/' },
                  { name: 'Contact Us', path: '/contact' },
               ]),
               {
                  '@context': 'https://schema.org',
                  '@type': 'ContactPage',
                  name: 'Contact Lush Software Development',
                  description: 'Get in touch with Lush Software Development for project inquiries, collaborations, or career opportunities. Based in New Delhi, India, serving clients worldwide.',
                  url: 'https://eternovatech.com/contact',
                  mainEntity: {
                     '@type': 'Organization',
                     name: 'Lush Software Development',
                     telephone: '+91 79999 99477',
                     email: 'support.eternovatech@gmail.com',
                     address: {
                        '@type': 'PostalAddress',
                        addressLocality: 'New Delhi',
                        addressRegion: 'Delhi',
                        addressCountry: 'IN',
                     },
                  },
               },
            ]}
         />

         {/* High-End Decorative Background SVG - Kinetic Concentric Rings */}
         <div className="contact-floating-shape absolute -top-10 -right-20 text-gray-200 pointer-events-none -z-10 opacity-70">
            <svg width="400" height="400" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
               <g className="animate-[spin_40s_linear_infinite]" style={{ transformOrigin: 'center' }}>
                  <circle cx="200" cy="200" r="160" stroke="currentColor" strokeWidth="2" strokeDasharray="4 20" strokeLinecap="round" />
                  <path d="M200 10 L200 60 M200 340 L200 390 M10 200 L60 200 M340 200 L390 200" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
               </g>
               <g className="animate-[spin_25s_linear_infinite_reverse]" style={{ transformOrigin: 'center' }}>
                  <circle cx="200" cy="200" r="120" stroke="currentColor" strokeWidth="1" strokeDasharray="10 10" />
               </g>
            </svg>
         </div>

         {/* Modern Abstract Corner Crosshair */}
         <div className="contact-floating-shape absolute top-[40%] -left-32 text-brand/10 pointer-events-none -z-10">
            <svg width="300" height="300" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
               <path d="M100 0 L100 200 M0 100 L200 100" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
               <circle cx="100" cy="100" r="80" stroke="currentColor" strokeWidth="0.5" />
            </svg>
         </div>

         {/* --- HEADER --- */}
         <div className="contact-header text-center mb-10 md:mb-16 relative z-10 flex flex-col items-center">
            <div className="contact-header-badge inline-flex items-center gap-2 px-4 py-2 mt-4  mb-6">
               <span className="w-2 h-2 rounded-full bg-brand animate-pulse shadow-brand"></span>
               <span className="text-[10px] md:text-xs font-extrabold tracking-[0.2em] text-[#111] uppercase">Let's Connect</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-[6rem] font-black tracking-tighter text-[#111] uppercase mb-4 leading-[0.9] flex flex-wrap justify-center gap-[0.2em]">
               <span className="contact-title-word block overflow-hidden">Ready</span>
               <span className="contact-title-word block overflow-hidden">To</span>
               <span className="contact-title-word text-brand relative inline-block pb-2">
                  Start?
                  <svg className="absolute bottom-1 md:bottom-2 left-0 w-full h-[8px] md:h-[12px] text-brand" viewBox="0 0 300 20" preserveAspectRatio="none">
                     <path d="M2 15 C 60 4, 150 4, 298 12" stroke="currentColor" strokeWidth="5" fill="none" strokeLinecap="round" />
                     <path d="M15 18 C 80 8, 220 8, 280 15" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.5" />
                  </svg>
               </span>
            </h1>

            <p className="contact-header-desc text-gray-500 font-medium text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
               Whether you have a wild idea, a complex problem, or just want to say hi, our team is ready to bring your vision to life.
            </p>
         </div>

         {/* --- SPLIT BENTO GRID LAYOUT --- */}
         <div className="contact-grid flex flex-col lg:flex-row gap-4 md:gap-6 mb-16 relative z-10 items-stretch">

            {/* Left Side: Dark Premium Theme */}
            <div className="contact-box lg:w-[40%] bg-[#111] text-white rounded-[24px] md:rounded-[32px] p-8 md:p-10 relative overflow-hidden shadow-2xl shrink-0 flex flex-col justify-between group outline outline-1 outline-white/10 outline-offset-[-8px]">
               {/* Ambient Background Gradient Glow */}
               <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-brand/20 via-transparent to-transparent opacity-50 pointer-events-none group-hover:scale-110 transition-transform duration-1000"></div>

               <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-8">
                     <span className="w-10 h-[2px] bg-brand block"></span>
                     <h3 className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-brand">Get In Touch</h3>
                  </div>

                  <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight mb-4 leading-tight">We'd love to hear from you.</h2>
                  <p className="text-gray-400 text-sm leading-relaxed mb-10 max-w-sm">Reach out to us for project inquiries, collaborations, or career opportunities.</p>

                  <div className="space-y-8">
                     {/* Premium Contact Items */}
                     <div className="group/item cursor-pointer">
                        <p className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.2em] mb-1 group-hover/item:text-brand transition-colors">Direct Line</p>
                        <p className="text-xl md:text-2xl font-medium tracking-tight group-hover/item:translate-x-2 transition-transform">+91 79999 99477</p>
                     </div>

                     <div className="group/item cursor-pointer">
                        <p className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.2em] mb-1 group-hover/item:text-brand transition-colors">Business Enquiries</p>
                        <p className="text-xl md:text-2xl font-medium tracking-tight group-hover/item:translate-x-2 transition-transform relative inline-block border-b border-transparent group-hover/item:border-brand transition-colors">
                           support.eternovatech@gmail.com
                        </p>
                     </div>

                     <div className="group/item cursor-default">
                        <p className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.2em] mb-1 group-hover/item:text-brand transition-colors">Headquarters</p>
                        <p className="text-lg font-medium tracking-tight leading-relaxed max-w-[280px]">
                           R-254, Greater Kailash-1<br />New Delhi - 110048
                        </p>
                     </div>
                  </div>
               </div>

               {/* Socials Block */}
               <div className="mt-12 flex items-center justify-between border-t border-white/10 pt-6 relative z-10">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Follow Us</p>
                  <div className="flex gap-4">
                     {[
                        {
                           name: 'X',
                           icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"></path></svg>
                        },
                        {
                           name: 'IG',
                           icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                        },
                        {
                           name: 'IN',
                           icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                        }
                     ].map((social, i) => (
                        <a key={i} href={social.name === 'IG' ? 'https://www.instagram.com/lush_softwaredevelopment/' : '#'} target={social.name === 'IG' ? '_blank' : undefined} rel={social.name === 'IG' ? 'noopener noreferrer' : undefined} aria-label={social.name} className="text-white hover:text-brand transition-colors relative group/social flex items-center justify-center p-1 w-8 h-8 rounded-full border border-white/10 hover:border-brand/30 bg-white/5 hover:bg-brand/10">
                           {social.icon}
                        </a>
                     ))}
                  </div>
               </div>
            </div>

            {/* Right Side: High-End Minimalist Form */}
            <div className="contact-box lg:w-[60%] bg-white rounded-[24px] md:rounded-[32px] p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.03)] border border-gray-100 relative overflow-hidden flex flex-col justify-center min-h-[500px]">

               {submitSuccess ? (
                  <div className="success-message relative z-10 flex flex-col items-center justify-center h-full text-center">
                     {/* Added classes for target: 'success-icon-box' and removed the tailwind bounce so GSAP takes over */}
                     <div className="success-icon-box w-24 h-24 bg-brand/10 text-brand rounded-full flex items-center justify-center mb-8 relative">
                        <div className="absolute inset-0 bg-brand/20 rounded-full animate-ping opacity-75"></div>
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="success-svg relative z-10">
                           <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                     </div>
                     {/* Added 'success-heading' class */}
                     <h3 className="success-heading text-4xl md:text-5xl font-black uppercase tracking-tight text-[#111] mb-4">Message Sent!</h3>
                     {/* Added 'success-desc' class */}
                     <p className="success-desc text-gray-500 font-medium text-lg max-w-sm mx-auto leading-relaxed">
                        Thank you for reaching out. Our team will get back to you within 24 hours.
                     </p>
                  </div>
               ) : (
                  <form
                     className={`space-y-6 relative z-10 lead-form transition-opacity duration-500 ${isSubmitting ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}
                     data-form-name="contact"
                     action="https://api.web3forms.com/submit"
                     method="POST"
                     onSubmit={handleFormSubmit}
                     onFocus={handleFormFocus}
                  >
                     <input type="hidden" name="access_key" value="46f52146-9254-4092-b088-d67ce2f8f356" />

                     {/* Elegant Floating Label Inputs */}
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="relative group">
                           <input type="text" id="firstName" name="firstName" placeholder=" " required className="w-full bg-transparent border-b border-gray-300 py-2 focus:border-brand focus:outline-none transition-colors peer text-lg font-bold text-[#111] rounded-none" />
                           <label htmlFor="firstName" className="absolute left-0 top-2 text-gray-400 font-bold uppercase tracking-[0.1em] text-[10px] transition-all peer-focus:-top-3 peer-focus:text-[9px] peer-focus:text-brand peer-[:not(:placeholder-shown)]:-top-3 peer-[:not(:placeholder-shown)]:text-[9px] cursor-text">First Name</label>
                        </div>
                        <div className="relative group">
                           <input type="text" id="lastName" name="lastName" placeholder=" " required className="w-full bg-transparent border-b border-gray-300 py-2 focus:border-brand focus:outline-none transition-colors peer text-lg font-bold text-[#111] rounded-none" />
                           <label htmlFor="lastName" className="absolute left-0 top-2 text-gray-400 font-bold uppercase tracking-[0.1em] text-[10px] transition-all peer-focus:-top-3 peer-focus:text-[9px] peer-focus:text-brand peer-[:not(:placeholder-shown)]:-top-3 peer-[:not(:placeholder-shown)]:text-[9px] cursor-text">Last Name</label>
                        </div>
                     </div>

                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="relative group">
                           <input type="email" id="email" name="email" placeholder=" " required className="w-full bg-transparent border-b border-gray-300 py-2 focus:border-brand focus:outline-none transition-colors peer text-lg font-bold text-[#111] rounded-none" />
                           <label htmlFor="email" className="absolute left-0 top-2 text-gray-400 font-bold uppercase tracking-[0.1em] text-[10px] transition-all peer-focus:-top-3 peer-focus:text-[9px] peer-focus:text-brand peer-[:not(:placeholder-shown)]:-top-3 peer-[:not(:placeholder-shown)]:text-[9px] cursor-text">Email Address</label>
                        </div>
                        <div className="relative group">
                           <input type="tel" id="phone" name="phone" placeholder=" " className="w-full bg-transparent border-b border-gray-300 py-2 focus:border-brand focus:outline-none transition-colors peer text-lg font-bold text-[#111] rounded-none" />
                           <label htmlFor="phone" className="absolute left-0 top-2 text-gray-400 font-bold uppercase tracking-[0.1em] text-[10px] transition-all peer-focus:-top-3 peer-focus:text-[9px] peer-focus:text-brand peer-[:not(:placeholder-shown)]:-top-3 peer-[:not(:placeholder-shown)]:text-[9px] cursor-text">Contact Number</label>
                        </div>
                     </div>

                     {/* Custom Premium Services Selector */}
                     <div className="space-y-3 pt-2">
                        <label className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-gray-400 block">I'm interested in...</label>
                        <div className="flex flex-wrap gap-2">
                           {['Web Design', 'App Development', 'Digital Marketing', 'Branding', 'SEO', 'Other'].map((service, i) => {
                              const isChecked = serviceParam ? service === serviceParam : i === 0;
                              return (
                                 <label key={i} className="cursor-pointer group/pill">
                                    <input type="checkbox" className="peer sr-only" name="service" value={service} defaultChecked={isChecked} />
                                    <div className="px-4 py-2 rounded-full border border-gray-300 text-gray-600 font-bold text-xs tracking-wide bg-white peer-checked:bg-[#111] peer-checked:text-white peer-checked:border-[#111] transition-all hover:border-gray-500 select-none">
                                       {service}
                                    </div>
                                 </label>
                              );
                           })}
                        </div>
                     </div>

                     <div className="relative group pt-2">
                        <textarea id="message" name="message" rows={2} placeholder=" " required className="w-full bg-transparent border-b border-gray-300 py-2 focus:border-brand focus:outline-none transition-colors peer text-lg font-bold text-[#111] resize-none rounded-none" defaultValue={planParam ? `I am interested in the ${planParam} Plan for my project.` : ''}></textarea>
                        <label htmlFor="message" className="absolute left-0 top-2 text-gray-400 font-bold uppercase tracking-[0.1em] text-[10px] transition-all peer-focus:-top-3 peer-focus:text-[9px] peer-focus:text-brand peer-[:not(:placeholder-shown)]:-top-3 peer-[:not(:placeholder-shown)]:text-[9px] cursor-text">Tell us about your project</label>
                     </div>

                     {/* Refined Submit Button */}
                     <button type="submit" disabled={isSubmitting} className="bg-[#111] text-white flex items-center justify-between w-full font-black tracking-widest uppercase text-xs px-6 py-4 rounded-full hover:bg-brand transition-colors duration-300 shadow-xl group mt-6 disabled:opacity-70 disabled:cursor-not-allowed">
                        <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                        <span className={`w-8 h-8 rounded-full bg-white/20 flex items-center justify-center transition-all duration-300 transform group-hover:bg-white group-hover:text-brand ${isSubmitting ? 'animate-spin' : 'group-hover:rotate-45'}`}>
                           {isSubmitting ? (
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                 <path d="M21 12a9 9 0 1 1-6.219-8.56"></path>
                              </svg>
                           ) : (
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                 <line x1="5" y1="12" x2="19" y2="12"></line>
                                 <polyline points="12 5 19 12 12 19"></polyline>
                              </svg>
                           )}
                        </span>
                     </button>
                  </form>
               )}
            </div>
         </div>
      </main>
   )
}