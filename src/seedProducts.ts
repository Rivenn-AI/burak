import dotenv from "dotenv";
dotenv.config();
import mongoose from "mongoose";
import ProductModel from "./schema/Product.model";
import {
  ProductCollection,
  ProductSize,
  ProductStatus,
  ProductVolume,
} from "./libs/enums/product.enum";

const sampleImages = [
  "uploads/products/037bbbb6-47f6-4574-9ba7-ce04e24b5dda.jpeg",
  "uploads/products/15d61002-28cb-4a8c-87a0-6dafdb86baf8.jpeg",
  "uploads/products/1df7981d-57a0-4afd-8cf8-4d0f5ed1d928.jpeg",
  "uploads/products/632360e7-1119-467b-bee0-9667b09fdea4.jpeg",
  "uploads/products/6515bc3a-fc86-4c78-b5b2-7e539e868e35.jpeg",
  "uploads/products/652f9e99-eab9-4975-98fe-c28782e0a822.jpeg",
  "uploads/products/7b220eb3-07ba-4254-aacc-03dbce1df27b.png",
  "uploads/products/91d065e4-e415-4eef-bcd1-ca2c9c06f6d1.jpeg",
  "uploads/products/b844b815-626e-43ad-a0a8-9a493c388bff.jpeg",
  "uploads/products/c6821f4a-3775-4c63-b1db-67ea52947b8b.jpeg",
  "uploads/products/f24942a5-6f5a-46bf-b280-c6f3c342a26d.jpeg",
  "uploads/products/f99a388f-ca89-4886-be32-d4c49d532684.jpg",
];

const productsData = [
  // ================= DISH (Taomlar - 8 ta) =================
  {
    productName: "Osh (Toshkent Palovi)",
    productCollection: ProductCollection.DISH,
    productPrice: 12,
    productLeftCount: 45,
    productSize: ProductSize.NORMAL,
    productVolume: ProductVolume.ONE,
    productDesc: "An'anaviy Toshkent to'y oshi devzira guruch va lahm mol go'shti bilan",
    productImages: [sampleImages[0], sampleImages[1]],
    productStatus: ProductStatus.PROCESS,
  },
  {
    productName: "Burak Maxsus Kebab",
    productCollection: ProductCollection.DISH,
    productPrice: 18,
    productLeftCount: 30,
    productSize: ProductSize.LARGE,
    productVolume: ProductVolume.ONE,
    productDesc: "Burak uslubidagi olovda pishirilgan shirali qo'y go'shti kebabi",
    productImages: [sampleImages[2], sampleImages[3]],
    productStatus: ProductStatus.PROCESS,
  },
  {
    productName: "Qozon Kabob",
    productCollection: ProductCollection.DISH,
    productPrice: 16,
    productLeftCount: 25,
    productSize: ProductSize.NORMAL,
    productVolume: ProductVolume.ONE,
    productDesc: "Qizargan kartoshka va yumshoq qovurilgan qo'zi go'shti",
    productImages: [sampleImages[4]],
    productStatus: ProductStatus.PROCESS,
  },
  {
    productName: "Tandir Go'sht",
    productCollection: ProductCollection.DISH,
    productPrice: 22,
    productLeftCount: 20,
    productSize: ProductSize.LARGE,
    productVolume: ProductVolume.ONE,
    productDesc: "Tandirda maxsus ziravorlar bilan pishirilgan toza lahm go'sht",
    productImages: [sampleImages[5]],
    productStatus: ProductStatus.PROCESS,
  },
  {
    productName: "Qovurma Lag'mon",
    productCollection: ProductCollection.DISH,
    productPrice: 11,
    productLeftCount: 40,
    productSize: ProductSize.NORMAL,
    productVolume: ProductVolume.ONE,
    productDesc: "Qo'lda cho'zilgan xamir, yangi sabzavotlar va go'sht bilan",
    productImages: [sampleImages[6]],
    productStatus: ProductStatus.PROCESS,
  },
  {
    productName: "Manti (5 dona)",
    productCollection: ProductCollection.DISH,
    productPrice: 9,
    productLeftCount: 50,
    productSize: ProductSize.SET,
    productVolume: ProductVolume.ONE,
    productDesc: "Yupqa xamir va mayin to'g'ralgan go'shtli an'anaviy manti",
    productImages: [sampleImages[7]],
    productStatus: ProductStatus.PROCESS,
  },
  {
    productName: "Beshbarmoq",
    productCollection: ProductCollection.DISH,
    productPrice: 17,
    productLeftCount: 20,
    productSize: ProductSize.LARGE,
    productVolume: ProductVolume.ONE,
    productDesc: "Ot go'shti, qazi va nozik xamirdan tayyorlangan lazzatli taom",
    productImages: [sampleImages[8]],
    productStatus: ProductStatus.PROCESS,
  },
  {
    productName: "Chuchvara Sho'rva",
    productCollection: ProductCollection.DISH,
    productPrice: 8,
    productLeftCount: 35,
    productSize: ProductSize.NORMAL,
    productVolume: ProductVolume.ONE,
    productDesc: "Mayda go'shtli chuchvaralar va mazali go'sht bulyoni",
    productImages: [sampleImages[9]],
    productStatus: ProductStatus.PROCESS,
  },

  // ================= SALAD (Salatlar - 7 ta) =================
  {
    productName: "Achichiq-chuchuk",
    productCollection: ProductCollection.SALAD,
    productPrice: 4,
    productLeftCount: 60,
    productSize: ProductSize.NORMAL,
    productVolume: ProductVolume.ONE,
    productDesc: "Yangi uzilgan shirin pomidor, yupqa piyoz va achchiq qalampir",
    productImages: [sampleImages[10]],
    productStatus: ProductStatus.PROCESS,
  },
  {
    productName: "Sezar Salati (Tovuqli)",
    productCollection: ProductCollection.SALAD,
    productPrice: 8,
    productLeftCount: 35,
    productSize: ProductSize.NORMAL,
    productVolume: ProductVolume.ONE,
    productDesc: "Grilda pishirilgan tovuq filesi, parmesan pishlog'i va aysberg barglari",
    productImages: [sampleImages[11]],
    productStatus: ProductStatus.PROCESS,
  },
  {
    productName: "Grecheskiy Salat",
    productCollection: ProductCollection.SALAD,
    productPrice: 7,
    productLeftCount: 30,
    productSize: ProductSize.NORMAL,
    productVolume: ProductVolume.ONE,
    productDesc: "Zaytun, feta pishlog'i, bodring va pomidor zaytun moyi bilan",
    productImages: [sampleImages[0]],
    productStatus: ProductStatus.PROCESS,
  },
  {
    productName: "Bahor Salati",
    productCollection: ProductCollection.SALAD,
    productPrice: 5,
    productLeftCount: 40,
    productSize: ProductSize.NORMAL,
    productVolume: ProductVolume.ONE,
    productDesc: "Yangi redis, bodring, ko'katlar va tabiiy smetana",
    productImages: [sampleImages[1]],
    productStatus: ProductStatus.PROCESS,
  },
  {
    productName: "Klassik Olivye",
    productCollection: ProductCollection.SALAD,
    productPrice: 6,
    productLeftCount: 45,
    productSize: ProductSize.NORMAL,
    productVolume: ProductVolume.ONE,
    productDesc: "Klassik go'shtli va sabzavotli bayramona olivye salati",
    productImages: [sampleImages[2]],
    productStatus: ProductStatus.PROCESS,
  },
  {
    productName: "Smak Salati",
    productCollection: ProductCollection.SALAD,
    productPrice: 7,
    productLeftCount: 30,
    productSize: ProductSize.NORMAL,
    productVolume: ProductVolume.ONE,
    productDesc: "Pomidor, qarsildoq suxariklar, pishloq va sarimsoqli sous",
    productImages: [sampleImages[3]],
    productStatus: ProductStatus.PROCESS,
  },
  {
    productName: "Frantsuzcha Salat",
    productCollection: ProductCollection.SALAD,
    productPrice: 6,
    productLeftCount: 25,
    productSize: ProductSize.NORMAL,
    productVolume: ProductVolume.ONE,
    productDesc: "Qizil lavlagi, yong'oq va nozik sous bilan tayyorlangan salat",
    productImages: [sampleImages[4]],
    productStatus: ProductStatus.PROCESS,
  },

  // ================= DESSERT (Shirinliklar - 7 ta) =================
  {
    productName: "Burak Pista Baklava",
    productCollection: ProductCollection.DESSERT,
    productPrice: 9,
    productLeftCount: 40,
    productSize: ProductSize.SET,
    productVolume: ProductVolume.ONE,
    productDesc: "G'oziantep pista va tabiiy asal bilan tayyorlangan turkcha paxlava",
    productImages: [sampleImages[5]],
    productStatus: ProductStatus.PROCESS,
  },
  {
    productName: "Medovik Asalli Tort",
    productCollection: ProductCollection.DESSERT,
    productPrice: 6,
    productLeftCount: 30,
    productSize: ProductSize.NORMAL,
    productVolume: ProductVolume.ONE,
    productDesc: "Asalli nozik qatlamlar va qaymoqli krem bilan tayyorlangan desert",
    productImages: [sampleImages[6]],
    productStatus: ProductStatus.PROCESS,
  },
  {
    productName: "Chizkeyk Nyu-York",
    productCollection: ProductCollection.DESSERT,
    productPrice: 7,
    productLeftCount: 25,
    productSize: ProductSize.NORMAL,
    productVolume: ProductVolume.ONE,
    productDesc: "Klassik filadelfiya pishlog'i va vanil ta'miga ega nozik chizkeyk",
    productImages: [sampleImages[7]],
    productStatus: ProductStatus.PROCESS,
  },
  {
    productName: "Shokoladli Fondan",
    productCollection: ProductCollection.DESSERT,
    productPrice: 8,
    productLeftCount: 20,
    productSize: ProductSize.NORMAL,
    productVolume: ProductVolume.ONE,
    productDesc: "Ichidan oqib chiquvchi issiq Belgiya shokoladi va vanilli muzqaymoq",
    productImages: [sampleImages[8]],
    productStatus: ProductStatus.PROCESS,
  },
  {
    productName: "Turk Kunefesi",
    productCollection: ProductCollection.DESSERT,
    productPrice: 10,
    productLeftCount: 20,
    productSize: ProductSize.SET,
    productVolume: ProductVolume.ONE,
    productDesc: "Issiq eritilgan pishloq, kadayif xamiri va shakarli qiyom",
    productImages: [sampleImages[9]],
    productStatus: ProductStatus.PROCESS,
  },
  {
    productName: "Klassik Tiramisu",
    productCollection: ProductCollection.DESSERT,
    productPrice: 7,
    productLeftCount: 30,
    productSize: ProductSize.NORMAL,
    productVolume: ProductVolume.ONE,
    productDesc: "Italyancha maskarpone va espresso qahvasiga to'yingan desert",
    productImages: [sampleImages[10]],
    productStatus: ProductStatus.PROCESS,
  },
  {
    productName: "Mevali Asorti",
    productCollection: ProductCollection.DESSERT,
    productPrice: 11,
    productLeftCount: 20,
    productSize: ProductSize.LARGE,
    productVolume: ProductVolume.ONE,
    productDesc: "Mavsumiy sarxil uzilgan toza mevalar to'plami",
    productImages: [sampleImages[11]],
    productStatus: ProductStatus.PROCESS,
  },

  // ================= DRINK (Ichimliklar - 7 ta) =================
  {
    productName: "Ko'k Choy (Choynak)",
    productCollection: ProductCollection.DRINK,
    productPrice: 2,
    productLeftCount: 100,
    productSize: ProductSize.NORMAL,
    productVolume: ProductVolume.ONE,
    productDesc: "An'anaviy 95-ko'k choy novvot bilan choynakda tortiladi",
    productImages: [sampleImages[0]],
    productStatus: ProductStatus.PROCESS,
  },
  {
    productName: "Limonli Qora Choy",
    productCollection: ProductCollection.DRINK,
    productPrice: 3,
    productLeftCount: 100,
    productSize: ProductSize.NORMAL,
    productVolume: ProductVolume.ONE,
    productDesc: "Limon va yalpiz barglari bilan damlangan xushbo'y qora choy",
    productImages: [sampleImages[1]],
    productStatus: ProductStatus.PROCESS,
  },
  {
    productName: "Coca-Cola (0.5L)",
    productCollection: ProductCollection.DRINK,
    productPrice: 2,
    productLeftCount: 150,
    productSize: ProductSize.SAMALL,
    productVolume: ProductVolume.HALF,
    productDesc: "Muzdek tetiklashtiruvchi klassik Coca-Cola",
    productImages: [sampleImages[2]],
    productStatus: ProductStatus.PROCESS,
  },
  {
    productName: "Fanta Orange (0.5L)",
    productCollection: ProductCollection.DRINK,
    productPrice: 2,
    productLeftCount: 120,
    productSize: ProductSize.SAMALL,
    productVolume: ProductVolume.HALF,
    productDesc: "Apelsin ta'mli salqin ichimlik",
    productImages: [sampleImages[3]],
    productStatus: ProductStatus.PROCESS,
  },
  {
    productName: "Yangi Siqilgan Apelsin Sharbati",
    productCollection: ProductCollection.DRINK,
    productPrice: 5,
    productLeftCount: 50,
    productSize: ProductSize.SAMALL,
    productVolume: ProductVolume.HALF,
    productDesc: "100% tabiiy yangi siqilgan apelsin sharbati (fresh)",
    productImages: [sampleImages[4]],
    productStatus: ProductStatus.PROCESS,
  },
  {
    productName: "Muzli Moxito",
    productCollection: ProductCollection.DRINK,
    productPrice: 4,
    productLeftCount: 60,
    productSize: ProductSize.SAMALL,
    productVolume: ProductVolume.HALF,
    productDesc: "Yalpiz, laym va muz bo'laklari bilan tetiklantiruvchi kokteyl",
    productImages: [sampleImages[5]],
    productStatus: ProductStatus.PROCESS,
  },
  {
    productName: "Uy Ayroni",
    productCollection: ProductCollection.DRINK,
    productPrice: 2,
    productLeftCount: 80,
    productSize: ProductSize.SAMALL,
    productVolume: ProductVolume.HALF,
    productDesc: "Yalpiz va rayhon qo'shilgan muzdek tabiiy suzma ayron",
    productImages: [sampleImages[6]],
    productStatus: ProductStatus.PROCESS,
  },

  // ================= OTHER (Boshqalar - 6 ta) =================
  {
    productName: "Tandir Non",
    productCollection: ProductCollection.OTHER,
    productPrice: 1.5,
    productLeftCount: 120,
    productSize: ProductSize.NORMAL,
    productVolume: ProductVolume.ONE,
    productDesc: "Issiqqina qarsildoq tandir patir non",
    productImages: [sampleImages[7]],
    productStatus: ProductStatus.PROCESS,
  },
  {
    productName: "Go'shtli Somsa",
    productCollection: ProductCollection.OTHER,
    productPrice: 3,
    productLeftCount: 80,
    productSize: ProductSize.NORMAL,
    productVolume: ProductVolume.ONE,
    productDesc: "Tandirda pishirilgan qarsildoq go'shtli somsa",
    productImages: [sampleImages[8]],
    productStatus: ProductStatus.PROCESS,
  },
  {
    productName: "Qazi Asorti",
    productCollection: ProductCollection.OTHER,
    productPrice: 14,
    productLeftCount: 30,
    productSize: ProductSize.NORMAL,
    productVolume: ProductVolume.ONE,
    productDesc: "Ot go'shtidan tayyorlangan sarxil va lazzatli qazi bo'laklari",
    productImages: [sampleImages[9]],
    productStatus: ProductStatus.PROCESS,
  },
  {
    productName: "Fri Kartoshkasi",
    productCollection: ProductCollection.OTHER,
    productPrice: 3.5,
    productLeftCount: 70,
    productSize: ProductSize.NORMAL,
    productVolume: ProductVolume.ONE,
    productDesc: "Qarsildoq oltinrang kartoshka fri maxsus sous bilan",
    productImages: [sampleImages[10]],
    productStatus: ProductStatus.PROCESS,
  },
  {
    productName: "Pishloqli Assorti",
    productCollection: ProductCollection.OTHER,
    productPrice: 12,
    productLeftCount: 25,
    productSize: ProductSize.SET,
    productVolume: ProductVolume.ONE,
    productDesc: "Turli xil elita pishloqlar, asal va yong'oq bilan ajoyib gazak",
    productImages: [sampleImages[11]],
    productStatus: ProductStatus.PROCESS,
  },
  {
    productName: "Maxsus Souslar To'plami",
    productCollection: ProductCollection.OTHER,
    productPrice: 2,
    productLeftCount: 90,
    productSize: ProductSize.SET,
    productVolume: ProductVolume.ONE,
    productDesc: "Oq sarimsoqli sous, shashlik sousi va o'tkir pomidorli adjika",
    productImages: [sampleImages[0]],
    productStatus: ProductStatus.PROCESS,
  },
];

async function seedProducts() {
  try {
    console.log("MongoDB ga ulanmoqda...");
    await mongoose.connect(process.env.MONGO_URL as string);
    console.log("MongoDB ga ulandi!");

    let insertedCount = 0;
    let skippedCount = 0;

    for (const item of productsData) {
      const exists = await ProductModel.findOne({
        productName: item.productName,
        productSize: item.productSize,
        productVolume: item.productVolume,
      });

      if (!exists) {
        await ProductModel.create(item);
        console.log(`+ Qo'shildi: [${item.productCollection}] ${item.productName}`);
        insertedCount++;
      } else {
        console.log(`~ Mavjud (o'tkazib yuborildi): [${item.productCollection}] ${item.productName}`);
        skippedCount++;
      }
    }

    console.log("\n==========================================");
    console.log(`Jami yangi qo'shildi: ${insertedCount} ta`);
    console.log(`Oldindan mavjud bo'lgan: ${skippedCount} ta`);
    console.log("Barcha taom turlari bo'yicha mahsulotlar tayyor!");
    console.log("==========================================");
  } catch (error) {
    console.error("Xatolik yuz berdi:", error);
  } finally {
    await mongoose.disconnect();
    console.log("MongoDB aloqasi uzildi.");
    process.exit(0);
  }
}

seedProducts();
