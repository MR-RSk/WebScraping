
import axios from 'axios';
import { DOMParser } from '@xmldom/xmldom';
import * as xpath from 'xpath';

//const url = 'https://parahillswestpeterkittletoyota.dealer.toyota.com.au/new-vehicles-all/coaster';
//const url = 'https://parahillswestpeterkittletoyota.dealer.toyota.com.au/new-vehicles-all/corolla';
//const url = 'https://parahillswestpeterkittletoyota.dealer.toyota.com.au/new-vehicles-all/gr-yaris';
//const url = 'https://parahillswestpeterkittletoyota.dealer.toyota.com.au/new-vehicles-all/yaris-cross';
//const url = 'https://parahillswestpeterkittletoyota.dealer.toyota.com.au/new-vehicles-all/c-hr';
//const url = 'https://parahillswestpeterkittletoyota.dealer.toyota.com.au/new-vehicles-all/gr-supra';
//const url = 'https://parahillswestpeterkittletoyota.dealer.toyota.com.au/new-vehicles-all/gr86';
const url ='https://parahillswestpeterkittletoyota.dealer.toyota.com.au/new-vehicles/dealer-stock/?referring_cta=secondary_header';

//const url= 'https://www.northpointtoyota.com.au/used-car/list/?referring_cta=secondary_header#/s/N4IgLgpgTgtiBcIQBoQGMD2A7AJgSzD2wGcEBtEABSggFoB5AdywhxAF1VMAbDAVyil4ZTuCgBDLMRh5ixIlPKiMYABbQhI1DBgAjTaBjiA1hARJtGHBG7mUIXeJwBzM4hABfUQAcoeNG6gAGZQGHDwWHzc3KhgGAiR0R6oAJ4Q4lAIwaHhiTHg8RFR3MkgxjBC2WEJxbGFeaVBfDaaojh+AG4QACop3hCtqMTpYJUgIdVF0XU1Sai6Vim9/YMgxGDikKu8aJsKqwDKGFCQOABCKeZBI/YAksQAMrJgAGp4EIwIQeLcw6iU4lcBzwAC83ABWAAMqAAwgIaFgwADXAgAIweIA';

  async function searchScrape() {
    try {
    const response = await axios.get<string>(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      }
    });

      const html: string = response.data;

      const doc = new DOMParser({
      errorHandler: { warning: () => {},
                      error: () => {}, 
                      fatalError: () => {} 
                    }
      }).parseFromString(html, 'text/html');

      const select = xpath.useNamespaces({});

      const titleNodes = select("//*[contains(text(), 'Toyota') and contains(text(), '(') and contains(text(), ')') and contains(text(),'20')]", doc) as Node[];
      const priceNodes = select("//*[contains(text(), '$') and contains(text(),'*')]",doc) as Node[];
      

      //const titleNodes = select("h2[contains(@class, 'title') or contains(@class, 'name')//a]",doc)as Node[]

      const getTitles = titleNodes
       .map(node => node.textContent?.trim() || '')
       .filter(title => 
        title.length > 40 && title.includes('Toyota') && title.includes('(') && title.includes(')') && !title.includes('dataLayer'));
      const getPrices = priceNodes
       .map(node=> node.textContent?.trim() || '')
       .filter(price=>
        price.includes('$') && price.includes('*'));
    

      
      const vehicleDetails = getTitles.map((title,i)=>({
          title,
          price: getPrices[i] || 'Price not listed'
        }));



        
    console.log('Found Titles:', getTitles);
    console.log('Total:', getTitles.length);
    console.log('Prices',getPrices);
    console.log('Total Prices collected',getPrices.length);
    console.log('Vehicles with Prices:',vehicleDetails)

  } catch (error: any) {
    console.error('Error:', error.message);
  }

  
}

searchScrape();

