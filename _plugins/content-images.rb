# 글마다 만든 이미지 폴더를 사이트에 올립니다.
#
# eon-editor는 소식·프로젝트 이미지를 컬렉션 폴더 이름을 붙인 곳에 저장합니다.
#   content/_news/2026/2026-08-20-ai-summit.md → content/images/news/_news/2026/ai-summit/
#   content/_projects/igzo-tft.md             → content/images/projects/_projects/igzo-tft/
# Jekyll은 "_"로 시작하는 폴더를 건너뛰므로, content/images 아래의 그런 폴더에 든
# 파일만 여기서 정적 파일로 더해 줍니다. (_config.yml의 include로는 content/_news 글까지
# 일반 페이지로 읽혀 버려서 쓰지 않습니다.)
Jekyll::Hooks.register :site, :post_read do |site|
  images_dir = "content/images"
  base = site.in_source_dir(images_dir)
  next unless File.directory?(base)

  Dir.glob("**/_*/**/*", base: base).sort.each do |rel|
    next unless File.file?(File.join(base, rel))
    next if File.basename(rel).start_with?(".")

    dir = File.join(images_dir, File.dirname(rel))
    site.static_files << Jekyll::StaticFile.new(site, site.source, dir, File.basename(rel))
  end
end
