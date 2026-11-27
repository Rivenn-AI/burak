import dotenv from "dotenv";
dotenv.config();
import mongoose from "mongoose";
import https from "https";
import fs from "fs";
import path from "path";
import { v4 as uuidv4 } from "uuid";
import ProductModel from "./schema/Product.model";
import {
  ProductCollection,
  ProductSize,
  ProductStatus,
  ProductVolume,
} from "./libs/enums/product.enum";

const uploadsDir = path.join(process.cwd(), "uploads", "products");

if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

function downloadImage(url: string, destPath: string): Promise<string> {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        if (!res.headers.location) return reject(new Error("Redirect with no location"));
        return downloadImage(res.headers.location, destPath).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        return reject(new Error(`Failed to download: status ${res.statusCode}`));
      }

      const fileStream = fs.createWriteStream(destPath);
      res.pipe(fileStream);

      fileStream.on("finish", () => {
        fileStream.close(() => resolve(destPath));
      });

      fileStream.on("error", (err) => {
        fs.unlink(destPath, () => {});
        reject(err);
      });
    }).on("error", (err) => {
      reject(err);
    });
  });
}

const foodItems = [
  // ================= DISH (Taomlar - 8 ta) =================
  {
    productName: "Osh (Toshkent Palovi)",
    productCollection: ProductCollection.DISH,
    productPrice: 12,
    productLeftCount: 45,
    productSize: ProductSize.NORMAL,
    productVolume: ProductVolume.ONE,
    productDesc: "An'anaviy Toshkent to'y oshi devzira guruch va lahm mol go'shti bilan",
    imageUrl: "https://images.unsplash.com/photo-1633964913295-ceb43826e7c9?w=600&auto=format&fit=crop&q=80",
  },
  {
    productName: "Burak Maxsus Kebab",
    productCollection: ProductCollection.DISH,
    productPrice: 18,
    productLeftCount: 30,
    productSize: ProductSize.LARGE,
    productVolume: ProductVolume.ONE,
    productDesc: "Burak uslubidagi olovda pishirilgan shirali qo'y go'shti kebabi",
    imageUrl: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&auto=format&fit=crop&q=80",
  },
  {
    productName: "Qozon Kabob",
    productCollection: ProductCollection.DISH,
    productPrice: 16,
    productLeftCount: 25,
    productSize: ProductSize.NORMAL,
    productVolume: ProductVolume.ONE,
    productDesc: "Qizargan kartoshka va yumshoq qovurilgan qo'zi go'shti",
    imageUrl: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop&q=80",
  },
  {
    productName: "Tandir Go'sht",
    productCollection: ProductCollection.DISH,
    productPrice: 22,
    productLeftCount: 20,
    productSize: ProductSize.LARGE,
    productVolume: ProductVolume.ONE,
    productDesc: "Tandirda maxsus ziravorlar bilan pishirilgan toza lahm go'sht",
    imageUrl: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=600&auto=format&fit=crop&q=80",
  },
  {
    productName: "Qovurma Lag'mon",
    productCollection: ProductCollection.DISH,
    productPrice: 11,
    productLeftCount: 40,
    productSize: ProductSize.NORMAL,
    productVolume: ProductVolume.ONE,
    productDesc: "Qo'lda cho'zilgan xamir, yangi sabzavotlar va go'sht bilan",
    imageUrl: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&auto=format&fit=crop&q=80",
  },
  {
    productName: "Manti (5 dona)",
    productCollection: ProductCollection.DISH,
    productPrice: 9,
    productLeftCount: 50,
    productSize: ProductSize.SET,
    productVolume: ProductVolume.ONE,
    productDesc: "Yupqa xamir va mayin to'g'ralgan go'shtli an'anaviy manti",
    imageUrl: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=600&auto=format&fit=crop&q=80",
  },
  {
    productName: "Beshbarmoq",
    productCollection: ProductCollection.DISH,
    productPrice: 17,
    productLeftCount: 20,
    productSize: ProductSize.LARGE,
    productVolume: ProductVolume.ONE,
    productDesc: "Ot go'shti, qazi va nozik xamirdan tayyorlangan lazzatli taom",
    imageUrl: "https://images.unsplash.com/photo-1588168333986-5078d3ae3976?w=600&auto=format&fit=crop&q=80",
  },
  {
    productName: "Chuchvara Sho'rva",
    productCollection: ProductCollection.DISH,
    productPrice: 8,
    productLeftCount: 35,
    productSize: ProductSize.NORMAL,
    productVolume: ProductVolume.ONE,
    productDesc: "Mayda go'shtli chuchvaralar va mazali go'sht bulyoni",
    imageUrl: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&auto=format&fit=crop&q=80",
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
    imageUrl: "https://images.unsplash.com/photo-1592417817098-8f3d69104a47?w=600&auto=format&fit=crop&q=80",
  },
  {
    productName: "Sezar Salati (Tovuqli)",
    productCollection: ProductCollection.SALAD,
    productPrice: 8,
    productLeftCount: 35,
    productSize: ProductSize.NORMAL,
    productVolume: ProductVolume.ONE,
    productDesc: "Grilda pishirilgan tovuq filesi, parmesan pishlog'i va aysberg barglari",
    imageUrl: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=600&auto=format&fit=crop&q=80",
  },
  {
    productName: "Grecheskiy Salat",
    productCollection: ProductCollection.SALAD,
    productPrice: 7,
    productLeftCount: 30,
    productSize: ProductSize.NORMAL,
    productVolume: ProductVolume.ONE,
    productDesc: "Zaytun, feta pishlog'i, bodring va pomidor zaytun moyi bilan",
    imageUrl: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&auto=format&fit=crop&q=80",
  },
  {
    productName: "Bahor Salati",
    productCollection: ProductCollection.SALAD,
    productPrice: 5,
    productLeftCount: 40,
    productSize: ProductSize.NORMAL,
    productVolume: ProductVolume.ONE,
    productDesc: "Yangi redis, bodring, ko'katlar va tabiiy smetana",
    imageUrl: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&auto=format&fit=crop&q=80",
  },
  {
    productName: "Klassik Olivye",
    productCollection: ProductCollection.SALAD,
    productPrice: 6,
    productLeftCount: 45,
    productSize: ProductSize.NORMAL,
    productVolume: ProductVolume.ONE,
    productDesc: "Klassik go'shtli va sabzavotli bayramona olivye salati",
    imageUrl: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=600&auto=format&fit=crop&q=80",
  },
  {
    productName: "Smak Salati",
    productCollection: ProductCollection.SALAD,
    productPrice: 7,
    productLeftCount: 30,
    productSize: ProductSize.NORMAL,
    productVolume: ProductVolume.ONE,
    productDesc: "Pomidor, qarsildoq suxariklar, pishloq va sarimsoqli sous",
    imageUrl: "https://images.unsplash.com/photo-1505253758473-96b3015f21c9?w=600&auto=format&fit=crop&q=80",
  },
  {
    productName: "Frantsuzcha Salat",
    productCollection: ProductCollection.SALAD,
    productPrice: 6,
    productLeftCount: 25,
    productSize: ProductSize.NORMAL,
    productVolume: ProductVolume.ONE,
    productDesc: "Qizil lavlagi, yong'oq va nozik sous bilan tayyorlangan salat",
    imageUrl: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=80",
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
    imageUrl: "https://images.unsplash.com/photo-1519676867240-f03562e64548?w=600&auto=format&fit=crop&q=80",
  },
  {
    productName: "Medovik Asalli Tort",
    productCollection: ProductCollection.DESSERT,
    productPrice: 6,
    productLeftCount: 30,
    productSize: ProductSize.NORMAL,
    productVolume: ProductVolume.ONE,
    productDesc: "Asalli nozik qatlamlar va qaymoqli krem bilan tayyorlangan desert",
    imageUrl: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&auto=format&fit=crop&q=80",
  },
  {
    productName: "Chizkeyk Nyu-York",
    productCollection: ProductCollection.DESSERT,
    productPrice: 7,
    productLeftCount: 25,
    productSize: ProductSize.NORMAL,
    productVolume: ProductVolume.ONE,
    productDesc: "Klassik filadelfiya pishlog'i va vanil ta'miga ega nozik chizkeyk",
    imageUrl: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600&auto=format&fit=crop&q=80",
  },
  {
    productName: "Shokoladli Fondan",
    productCollection: ProductCollection.DESSERT,
    productPrice: 8,
    productLeftCount: 20,
    productSize: ProductSize.NORMAL,
    productVolume: ProductVolume.ONE,
    productDesc: "Ichidan oqib chiquvchi issiq Belgiya shokoladi va vanilli muzqaymoq",
    imageUrl: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&auto=format&fit=crop&q=80",
  },
  {
    productName: "Turk Kunefesi",
    productCollection: ProductCollection.DESSERT,
    productPrice: 10,
    productLeftCount: 20,
    productSize: ProductSize.SET,
    productVolume: ProductVolume.ONE,
    productDesc: "Issiq eritilgan pishloq, kadayif xamiri va shakarli qiyom",
    imageUrl: "https://images.unsplash.com/photo-1587314168485-3236d6710814?w=600&auto=format&fit=crop&q=80",
  },
  {
    productName: "Klassik Tiramisu",
    productCollection: ProductCollection.DESSERT,
    productPrice: 7,
    productLeftCount: 30,
    productSize: ProductSize.NORMAL,
    productVolume: ProductVolume.ONE,
    productDesc: "Italyancha maskarpone va espresso qahvasiga to'yingan desert",
    imageUrl: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&auto=format&fit=crop&q=80",
  },
  {
    productName: "Mevali Asorti",
    productCollection: ProductCollection.DESSERT,
    productPrice: 11,
    productLeftCount: 20,
    productSize: ProductSize.LARGE,
    productVolume: ProductVolume.ONE,
    productDesc: "Mavsumiy sarxil uzilgan toza mevalar to'plami",
    imageUrl: "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=600&auto=format&fit=crop&q=80",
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
    imageUrl: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=600&auto=format&fit=crop&q=80",
  },
  {
    productName: "Limonli Qora Choy",
    productCollection: ProductCollection.DRINK,
    productPrice: 3,
    productLeftCount: 100,
    productSize: ProductSize.NORMAL,
    productVolume: ProductVolume.ONE,
    productDesc: "Limon va yalpiz barglari bilan damlangan xushbo'y qora choy",
    imageUrl: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?w=600&auto=format&fit=crop&q=80",
  },
  {
    productName: "Coca-Cola (0.5L)",
    productCollection: ProductCollection.DRINK,
    productPrice: 2,
    productLeftCount: 150,
    productSize: ProductSize.SAMALL,
    productVolume: ProductVolume.HALF,
    productDesc: "Muzdek tetiklashtiruvchi klassik Coca-Cola",
    imageUrl: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=600&auto=format&fit=crop&q=80",
  },
  {
    productName: "Fanta Orange (0.5L)",
    productCollection: ProductCollection.DRINK,
    productPrice: 2,
    productLeftCount: 120,
    productSize: ProductSize.SAMALL,
    productVolume: ProductVolume.HALF,
    productDesc: "Apelsin ta'mli salqin ichimlik",
    imageUrl: "https://images.unsplash.com/photo-1624517452488-04869289c4ca?w=600&auto=format&fit=crop&q=80",
  },
  {
    productName: "Yangi Siqilgan Apelsin Sharbati",
    productCollection: ProductCollection.DRINK,
    productPrice: 5,
    productLeftCount: 50,
    productSize: ProductSize.SAMALL,
    productVolume: ProductVolume.HALF,
    productDesc: "100% tabiiy yangi siqilgan apelsin sharbati (fresh)",
    imageUrl: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=600&auto=format&fit=crop&q=80",
  },
  {
    productName: "Muzli Moxito",
    productCollection: ProductCollection.DRINK,
    productPrice: 4,
    productLeftCount: 60,
    productSize: ProductSize.SAMALL,
    productVolume: ProductVolume.HALF,
    productDesc: "Yalpiz, laym va muz bo'laklari bilan tetiklantiruvchi kokteyl",
    imageUrl: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&auto=format&fit=crop&q=80",
  },
  {
    productName: "Uy Ayroni",
    productCollection: ProductCollection.DRINK,
    productPrice: 2,
    productLeftCount: 80,
    productSize: ProductSize.SAMALL,
    productVolume: ProductVolume.HALF,
    productDesc: "Yalpiz va rayhon qo'shilgan muzdek tabiiy suzma ayron",
    imageUrl: "https://images.unsplash.com/photo-1528751014936-863e6e7a319c?w=600&auto=format&fit=crop&q=80",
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
    imageUrl: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=80",
  },
  {
    productName: "Go'shtli Somsa",
    productCollection: ProductCollection.OTHER,
    productPrice: 3,
    productLeftCount: 80,
    productSize: ProductSize.NORMAL,
    productVolume: ProductVolume.ONE,
    productDesc: "Tandirda pishirilgan qarsildoq go'shtli somsa",
    imageUrl: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&auto=format&fit=crop&q=80",
  },
  {
    productName: "Qazi Asorti",
    productCollection: ProductCollection.OTHER,
    productPrice: 14,
    productLeftCount: 30,
    productSize: ProductSize.NORMAL,
    productVolume: ProductVolume.ONE,
    productDesc: "Ot go'shtidan tayyorlangan sarxil va lazzatli qazi bo'laklari",
    imageUrl: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=600&auto=format&fit=crop&q=80",
  },
  {
    productName: "Fri Kartoshkasi",
    productCollection: ProductCollection.OTHER,
    productPrice: 3.5,
    productLeftCount: 70,
    productSize: ProductSize.NORMAL,
    productVolume: ProductVolume.ONE,
    productDesc: "Qarsildoq oltinrang kartoshka fri maxsus sous bilan",
    imageUrl: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&auto=format&fit=crop&q=80",
  },
  {
    productName: "Pishloqli Assorti",
    productCollection: ProductCollection.OTHER,
    productPrice: 12,
    productLeftCount: 25,
    productSize: ProductSize.SET,
    productVolume: ProductVolume.ONE,
    productDesc: "Turli xil elita pishloqlar, asal va yong'oq bilan ajoyib gazak",
    imageUrl: "https://images.unsplash.com/photo-1631379578550-7038263db699?w=600&auto=format&fit=crop&q=80",
  },
  {
    productName: "Maxsus Souslar To'plami",
    productCollection: ProductCollection.OTHER,
    productPrice: 2,
    productLeftCount: 90,
    productSize: ProductSize.SET,
    productVolume: ProductVolume.ONE,
    productDesc: "Oq sarimsoqli sous, shashlik sousi va o'tkir pomidorli adjika",
    imageUrl: "https://images.unsplash.com/photo-1472476443507-c7a5948772fc?w=600&auto=format&fit=crop&q=80",
  },
];

async function run() {
  try {
    console.log("MongoDB ga ulanmoqda...");
    await mongoose.connect(process.env.MONGO_URL as string);
    console.log("MongoDB ga ulandi!\n");

    let count = 0;
    for (const item of foodItems) {
      count++;
      const filename = `${uuidv4()}.jpeg`;
      const localFilePath = path.join(uploadsDir, filename);
      const relativePath = `uploads/products/${filename}`;

      console.log(`[${count}/${foodItems.length}] Rasm yuklab olinmoqda: ${item.productName}...`);
      try {
        await downloadImage(item.imageUrl, localFilePath);
      } catch (dlErr) {
        console.error(`  Xatolik rasm yuklashda (${item.productName}):`, dlErr);
      }

      const productPayload = {
        productName: item.productName,
        productCollection: item.productCollection,
        productPrice: item.productPrice,
        productLeftCount: item.productLeftCount,
        productSize: item.productSize,
        productVolume: item.productVolume,
        productDesc: item.productDesc,
        productImages: [relativePath],
        productStatus: ProductStatus.PROCESS,
      };

      const exists = await ProductModel.findOne({
        productName: item.productName,
        productSize: item.productSize,
        productVolume: item.productVolume,
      });

      if (!exists) {
        await ProductModel.create(productPayload);
        console.log(`  + Bazaga qo'shildi: [${item.productCollection}] ${item.productName}`);
      } else {
        await ProductModel.updateOne({ _id: exists._id }, { productImages: [relativePath] });
        console.log(`  ~ Rasmi yangilandi: [${item.productCollection}] ${item.productName}`);
      }
    }

    console.log("\n==========================================");
    console.log("Barcha 35 ta mahsulot va ularning yangi rasmlari muvaffaqiyatli yuklandi!");
    console.log("==========================================");
  } catch (err) {
    console.error("Xatolik:", err);
  } finally {
    await mongoose.disconnect();
    console.log("MongoDB aloqasi uzildi.");
    process.exit(0);
  }
}

run();
