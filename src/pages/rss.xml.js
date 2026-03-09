import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { COMPANY_INFO } from '../constants';

export async function GET(context) {
    const posts = await getCollection('blog');

    return rss({
        // Channel metadata
        title: `${COMPANY_INFO.name} - Eye Care Blog`,
        description: 'Expert eye care insights, tips, and news from the leading eye clinic in Kumasi, Ghana. Stay informed about your vision health with articles on eye examinations, glasses, contact lenses, and more.',
        site: context.site,

        // Items from blog posts
        items: posts.map((post) => ({
            title: post.data.title,
            pubDate: post.data.pubDate,
            description: post.data.description,
            link: `/blog/${post.slug}/`,
            author: post.data.author,
            categories: [post.data.category, 'Eye Care', 'Vision Health', 'Kumasi', 'Ghana'],
            // Custom fields for enhanced feed
            customData: `
        <media:content 
          url="${post.data.heroImage}" 
          medium="image" 
        />
        <dc:creator>${post.data.author}</dc:creator>
      `,
        })),

        // Custom XML namespaces
        xmlns: {
            media: 'http://search.yahoo.com/mrss/',
            dc: 'http://purl.org/dc/elements/1.1/',
            atom: 'http://www.w3.org/2005/Atom',
        },

        // Custom data for the channel
        customData: `
      <language>en-gh</language>
      <copyright>© ${new Date().getFullYear()} ${COMPANY_INFO.name}. All rights reserved.</copyright>
      <managingEditor>${COMPANY_INFO.email} (${COMPANY_INFO.name})</managingEditor>
      <webMaster>${COMPANY_INFO.email} (${COMPANY_INFO.name})</webMaster>
      <image>
        <url>https://perfectvisioneyecare.com/logo.jpeg</url>
        <title>${COMPANY_INFO.name}</title>
        <link>https://perfectvisioneyecare.com</link>
      </image>
      <atom:link href="https://perfectvisioneyecare.com/rss.xml" rel="self" type="application/rss+xml"/>
    `,

        // Stylesheet for pretty RSS viewing in browsers
        stylesheet: '/rss-styles.xsl',
    });
}
