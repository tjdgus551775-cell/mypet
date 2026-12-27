// 우리 아이 마당 링크 /yard/<나무>(2026-12-27, 시험판: 아직 사이트에 올리지 않음).
// 카톡·문자가 링크 미리보기를 만들 때 읽는 이름·글·아이 사진을 우리 서버(server/tree.mjs page)에서 받아 내준다. 사람이 누르면 그 페이지가 마당으로 넘긴다.
export async function onRequestGet({ params, request }) {
  const id = String(params.id ?? '');
  const home = Response.redirect(new URL('/', request.url).toString(), 302);
  if (!/^[a-z0-9]{12}$/.test(id)) return home;
  // (영어 화면에서 보낸 링크는 ?l=en: 미리보기 글이 영어로)
  const en = new URL(request.url).searchParams.get('l') === 'en' ? '?l=en' : '';
  try {
    const got = await fetch(`https://api.meongwol.co.kr/api/tree/page/${id}${en}`, { signal: AbortSignal.timeout(6000) });
    if (!got.ok && got.status !== 404) return home;
    return new Response(await got.text(), { status: got.status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
  } catch {
    // (서버가 잠깐 안 되면 마당 화면으로 바로 보낸다)
    return new Response(null, { status: 302, headers: { Location: `/?tree=${id}#/sky/home` } });
  }
}
