import { withSite } from '@/lib/withSite';

export default async function Home() {
  return withSite(async (site) => {
    return (
      <div>
        <h1>Website của app 5 {site.title}</h1>
        {/* <h1>Host website của {site.host}</h1>
        <h1>WebsiteId của {site.websiteId}</h1>
        <h1>PublicApiUri của {site.publicApiUri}</h1>
        <a href="/article">
          <h1>article page</h1>
        </a> */}
      </div>
    );
  });
}
