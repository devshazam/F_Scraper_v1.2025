import unirest from "unirest" ;
import cheerio from "cheerio";


export const getOrganicData = () => {
  return unirest
//     .get("https://www.google.com/search?q=javascript&gl=us&hl=en")
    .get("https://2gis.ru/volzhsky/search/%D1%80%D0%B0%D0%B7%D1%80%D0%B0%D0%B1%D0%BE%D1%82%D0%BA%D0%B0%20%D1%81%D0%B0%D0%B9%D1%82%D0%BE%D0%B2/page/2?m=44.627263%2C48.735275%2F9.69")
    .headers({
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/101.0.4951.54 Safari/537.36",
    })
    .then((response: any) => {
console.log(1, response.body)
      let $ = cheerio.load(response.body);
      console.log(response.status)
      let titles: string[] = [];
      let links: any = [];
      let snippets: string[] = [];
      let displayedLinks: string[] = [];

      $(".g .yuRUbf h3").each((i, el) => {
        titles[i] = $(el).text();
      });
      $(".yuRUbf a").each((i, el) => {
        links[i] = $(el).attr("href");
      });
      $(".g .VwiC3b ").each((i, el) => {
        snippets[i] = $(el).text();
      });
      $(".g .yuRUbf .NJjxre .tjvcx").each((i, el) => {
        displayedLinks[i] = $(el).text();
      });

      const organicResults = [];

      for (let i = 0; i < titles.length; i++) {
        organicResults[i] = {
          title: titles[i],
          links: links[i],
          snippet: snippets[i],
          displayedLink: displayedLinks[i],
        };
      }
      console.log(organicResults)
    });
};
