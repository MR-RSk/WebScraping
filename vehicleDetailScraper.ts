import axios from "axios";
import { DOMParser } from "@xmldom/xmldom";
import * as xpath from "xpath";



const url = 'https://northpointtoyota.dealer.toyota.com.au/inventory/yaris/ascent-sport/hatch/2025/JTDKBAA3701010911';  //Vehcile URL from "https://www.northpointtoyota.com.au/"
//const url = 'https://www.northpointtoyota.com.au/used-car/kia/sportage/s/b00055/';

//const url='https://www.northpointtoyota.com.au/used-car/subaru/forester/2-5i/b00065/'


async function detailScrape(){
    try{

        const response = await axios.get<string>(url,{
            headers:{
               'User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'}
        });

        const html:string = response.data;
        const doc = new DOMParser({
            errorHandler:{
                warning:()=>{},
                error:()=>{},
                fatalError:()=>{}}
        }).parseFromString(html,'text/html');

        const select = xpath.useNamespaces({});


        const vehiclePrice = select("normalize-space(//text()[contains(., '$')][1])", doc) as string;
        

        const allFeatures = {

           vin : select("normalize-space(//*[(text())='VIN']/following-sibling::*[1])",doc) as Node[],

           stockNumber : select("normalize-space(//*[contains((text()), 'Stock Number')]/following-sibling::*[1])",doc) as Node[],

           Colour : select("normalize-space(//*[contains((text()), 'Colour')]/following-sibling::*[1])",doc) as Node[],

           BodyStyle : select("normalize-space(//*[contains((text()), 'Body Style')]/following-sibling::*[1])",doc) as Node[],

           EngineDescriptions : select("normalize-space(//*[contains((text()), 'Engine Description')]/following-sibling::*[1])",doc) as Node[],

           Dimensions : select("normalize-space(//*[contains((text()), 'Dimensions')]/following-sibling::*[1])",doc) as Node[],

           WheelBase : select("normalize-space(//*[contains((text()), 'Wheelbase')]/following-sibling::*[1])",doc) as Node[],

           TowingCapacity : select("normalize-space(//*[contains((text()), 'Towing Capacity')]/following-sibling::*[1])",doc) as Node[],

           BodyType : select("normalize-space(//*[contains((text()), 'Body Type')]/following-sibling::*[1])",doc) as Node[],

           //Location : select("normalize-space(//*[contains((text()), 'Location')]/following-sibling::*[1])",doc) as Node[],
           Location : select("(//*[self::li or self::div][.//*[normalize-space()='Location']]//*[not(*)][string-length(normalize-space()) < 20])",doc) as Node[],

           Kilometres : select("normalize-space(//*[contains((text()), 'Kilometres')]/following-sibling::*[1])",doc) as Node[],

          // PostCode : select("normalize-space(//*[contains((text()), 'Postcode')]/following-sibling::*[1])",doc) as Node[],
           PostCode : select("(//*[self::li or self::div][.//*[normalize-space()='Postcode']]//*[not(*)][string-length(normalize-space()) < 20])",doc) as Node[],



           RegistrationPlate : select("normalize-space(//*[contains((text()), 'RegistrationPlate')]/following-sibling::*[1])",doc) as Node[],
    
       }
       //console.log("Allfeatures",allFeatures)

        // const getPrice = vehiclePrice
        // .map(node=>node.textContent?.trim() || '')
        // .filter(price=> price.includes('$') && !price.includes('*'))
        // .map(node=>node.replace('Driveaway','').trim())



        // console.log("Price :",getPrice);

       // console.log("Features",{ vin, stockNumber ,Kilometres ,Colour ,BodyStyle ,EngineDescriptions ,Dimensions ,WheelBase,TowingCapacity ,BodyType , RegistrationPlate ,Location ,PostCode });

        //   const cleanFeatures = Object.fromEntries(
        //   Object.entries(allFeatures).map(([key, value]) =>
        //     [ key,
        //    value.trim() === '' ? 'Not mentioned' : value
        //     ]
        // )
        //    );

           const cleanFeatures = Object.fromEntries(
           Object.entries(allFeatures).map(([key, value]) => {
             let text = '';

                 if (typeof value === 'string') {
                 text = value;
                 }
                 else if (Array.isArray(value)) {
                 text = value
                 .map(v => v.textContent || '')
                 .join(' ')
                 .replace(/\s+/g, ' ')
                 .trim();
                 }

                 return [key, text === '' ? 'Not mentioned' : text];
                 })
            );

        
        console.log("Price:", vehiclePrice);
        console.log('Features:', cleanFeatures);


    }
    catch (error: any){
        console.error('Error:', error.message);
    }
}

detailScrape();



//ONLY WORKS FOR STOCK CARS