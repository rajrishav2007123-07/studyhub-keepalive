// StudyHub keep-alive: har 3 din Supabase ko ek chhoti read request bhejta hai,
// taaki free project "inactive" hokar pause na ho. Isme koi secret nahi hai.
export default {
  async scheduled(event, env, ctx) {
    ctx.waitUntil(
      fetch(`${env.SB_URL}/rest/v1/posts?select=id&limit=1`, { headers: { apikey: env.SB_KEY } })
    );
  },
  async fetch() { return new Response('studyhub keepalive ok'); },
};
