$pattern = '(?<!@)EternovaTech(?!\.com)'
$replacement = 'Eternova Tech'
$base = 'c:\Users\Acer\Desktop\agensy'

$files = @(
  'src\analytics\components\AnalyticsProvider.tsx',
  'src\analytics\hooks\usePageTracking.ts',
  'src\components\FAQ.tsx',
  'src\components\Footer.tsx',
  'src\components\Navbar.tsx',
  'src\components\SEO.tsx',
  'src\components\NotionEditor\EditorStyles.css',
  'src\pages\AboutUs.tsx',
  'src\pages\Admin.tsx',
  'src\pages\Blog.tsx',
  'src\pages\BrandIdentityService.tsx',
  'src\pages\ContactUs.tsx',
  'src\pages\DigitalMarketingService.tsx',
  'src\pages\Home.tsx',
  'src\pages\MobileAppService.tsx',
  'src\pages\PrivacyPolicy.tsx',
  'src\pages\Projects.tsx',
  'src\pages\Services.tsx',
  'src\pages\UiUxDesignService.tsx',
  'src\pages\WebDesignService.tsx',
  'src\utils\seoSchemas.ts',
  'public\llms.txt',
  'public\robots.txt',
  'public\sitemap-static.xml',
  'api\sitemap.ts',
  'scripts\prerender.js',
  'index.html'
)

foreach ($rel in $files) {
  $path = Join-Path $base $rel
  if (Test-Path $path) {
    $content = Get-Content -Path $path -Raw -Encoding UTF8
    $newContent = [regex]::Replace($content, $pattern, $replacement)
    if ($content -ne $newContent) {
      [System.IO.File]::WriteAllText($path, $newContent, [System.Text.Encoding]::UTF8)
      $count = ([regex]::Matches($content, $pattern)).Count
      Write-Host "UPDATED ($count replacements): $rel"
    } else {
      Write-Host "SKIPPED (no match): $rel"
    }
  } else {
    Write-Host "NOT FOUND: $rel"
  }
}
Write-Host ""
Write-Host "Done! All files processed."
