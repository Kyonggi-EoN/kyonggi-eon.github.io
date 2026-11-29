# 글 본문의 <img>에 loading="lazy"를 붙여, 화면에 가까워질 때 사진을 받게 합니다.
# 블로그 글·소식·프로젝트 본문(Markdown을 HTML로 바꾼 직후, 레이아웃을 씌우기 전)만 고치므로
# 글 맨 위 대표 사진이나 홈 첫 화면 사진은 그대로 바로 받습니다.
# 이미 loading을 적은 <img>는 건드리지 않습니다. 코드 블록 안의 <img>는 &lt;img로 바뀌어 있어 해당하지 않습니다.
Jekyll::Hooks.register :documents, :post_convert do |doc|
  next unless doc.output_ext == ".html"

  doc.content = doc.content.gsub(/<img\b(?![^>]*\bloading=)/i, '<img loading="lazy"')
end
