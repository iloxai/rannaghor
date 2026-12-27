
const CATS=[["all","সব","All"],["rice","ভাত ও খিচুড়ি","Rice"],["curry","ঝোল ও ভুনা","Curry"],["veg","সবজি ও শাক","Veg"],["quick","ঝটপট","Quick"],["healthy","হালকা ও স্বাস্থ্যকর","Light"],["sweet","মিষ্টি","Sweet"]];
const R=[
{id:1,n:["ডিম ভাজি","Egg Fry"],c:"quick",m:["bachelor","student"],t:10,s:1,k:210,d:["সহজ","Easy"],col:"#ffffff",desc:["ব্যাচেলর জীবনের সেরা বন্ধু। ভাত, রুটি দুটোর সঙ্গেই জমে।","A bachelor favourite, great with rice or roti."],ing:[["ডিম","Egg",2,"টা/pc"],["পেঁয়াজ কুচি","Onion chopped",1,"টা/pc"],["কাঁচা মরিচ","Green chilli",2,"টা/pc"],["হলুদ গুঁড়া","Turmeric",0.25,"চা চামচ/tsp"],["লবণ","Salt",0.5,"চা চামচ/tsp"],["তেল","Oil",1,"টেবিল চামচ/tbsp"]],steps:[["ডিম, পেঁয়াজ, মরিচ, হলুদ আর লবণ একসাথে ভালো করে ফেটাও।","Beat eggs with onion, chilli, turmeric and salt."],["কড়াইতে তেল গরম করে ডিমের মিশ্রণ ঢেলে দাও।","Heat oil in a pan and pour in the egg mix."],["মাঝারি আঁচে ২ মিনিট রেখে উল্টে দাও, আরও ১ মিনিট ভাজো।","Cook 2 minutes, flip, fry 1 more minute."],["গরম গরম ভাতের সঙ্গে পরিবেশন করো।","Serve hot with rice."]]},
{id:2,n:["আলু ভর্তা","Aloo Bhorta"],c:"quick",m:["bachelor","student","patient"],t:20,s:2,k:180,d:["সহজ","Easy"],col:"#ffffff",desc:["সেদ্ধ আলু, সরিষার তেল আর শুকনো মরিচের ঘ্রাণ।","Mashed potato with mustard oil and dried chilli."],ing:[["আলু","Potato",4,"টা/pc"],["পেঁয়াজ কুচি","Onion chopped",1,"টা/pc"],["শুকনো মরিচ","Dried chilli",3,"টা/pc"],["সরিষার তেল","Mustard oil",1,"টেবিল চামচ/tbsp"],["ধনেপাতা","Coriander",2,"টেবিল চামচ/tbsp"],["লবণ","Salt",0.5,"চা চামচ/tsp"]],steps:[["আলু সেদ্ধ করে খোসা ছাড়িয়ে নাও।","Boil potatoes and peel."],["শুকনো মরিচ তেলে ভেজে গুঁড়া করো।","Fry dried chillies and crush."],["আলু, পেঁয়াজ, মরিচ, তেল, লবণ একসাথে মেখে নাও।","Mash everything together with oil and salt."],["ধনেপাতা ছড়িয়ে পরিবেশন করো।","Top with coriander and serve."]]},
{id:3,n:["মসুর ডাল","Masoor Dal"],c:"curry",m:["bachelor","student","patient"],t:25,s:3,k:160,d:["সহজ","Easy"],col:"#ffffff",desc:["পাতলা ডাল, ভাতের সঙ্গে প্রতিদিনের সঙ্গী।","Light lentil soup for everyday rice."],ing:[["মসুর ডাল","Red lentils",1,"কাপ/cup"],["হলুদ গুঁড়া","Turmeric",0.5,"চা চামচ/tsp"],["রসুন কুচি","Garlic chopped",4,"কোয়া/clove"],["শুকনো মরিচ","Dried chilli",2,"টা/pc"],["তেল","Oil",1,"টেবিল চামচ/tbsp"],["লবণ","Salt",1,"চা চামচ/tsp"]],steps:[["ডাল ধুয়ে ৩ কাপ পানি আর হলুদ দিয়ে সেদ্ধ বসাও।","Wash dal, boil with 3 cups water and turmeric."],["ডাল গলে গেলে লবণ দিয়ে ঘুঁটে নাও।","When soft, add salt and whisk."],["তেলে রসুন আর শুকনো মরিচ ভেজে ফোড়ন দাও।","Fry garlic and chilli in oil, add as tempering."],["২ মিনিট ফুটিয়ে নামাও।","Simmer 2 minutes and serve."]]},
{id:4,n:["সবজি খিচুড়ি","Vegetable Khichuri"],c:"rice",m:["bachelor","student","patient"],t:40,s:3,k:420,d:["মাঝারি","Medium"],col:"#ffffff",desc:["এক হাঁড়িতে ভাত, ডাল, সবজি। বৃষ্টির দিনে সেরা।","Rice, dal and vegetables in one pot."],ing:[["চাল","Rice",1.5,"কাপ/cup"],["মুগ ডাল","Moong dal",0.5,"কাপ/cup"],["আলু","Potato",2,"টা/pc"],["গাজর","Carrot",1,"টা/pc"],["ফুলকপি","Cauliflower",1,"কাপ/cup"],["পেঁয়াজ","Onion",2,"টা/pc"],["আদা বাটা","Ginger paste",1,"চা চামচ/tsp"],["হলুদ গুঁড়া","Turmeric",1,"চা চামচ/tsp"],["তেল","Oil",3,"টেবিল চামচ/tbsp"],["লবণ","Salt",1.5,"চা চামচ/tsp"]],steps:[["চাল আর ডাল ধুয়ে ২০ মিনিট ভিজিয়ে রাখো।","Wash rice and dal, soak 20 minutes."],["তেলে পেঁয়াজ, আদা, হলুদ কষিয়ে সবজি দাও।","Fry onion, ginger, turmeric, add vegetables."],["চাল-ডাল দিয়ে ৪ কাপ গরম পানি আর লবণ দাও।","Add rice-dal, 4 cups hot water and salt."],["ঢেকে কম আঁচে ২০ মিনিট রান্না করো।","Cover and cook on low 20 minutes."],["নেড়ে ৫ মিনিট দমে রেখে পরিবেশন করো।","Rest 5 minutes and serve."]]},
{id:5,n:["মুরগির ঝোল","Chicken Curry"],c:"curry",m:["bachelor","student"],t:45,s:4,k:380,d:["মাঝারি","Medium"],col:"#ffffff",desc:["আলু দিয়ে ঘরোয়া মুরগির ঝোল, মায়ের হাতের স্বাদ।","Homestyle chicken curry with potato."],ing:[["মুরগি","Chicken",800,"গ্রাম/g"],["আলু","Potato",3,"টা/pc"],["পেঁয়াজ বাটা","Onion paste",0.5,"কাপ/cup"],["আদা বাটা","Ginger paste",1,"টেবিল চামচ/tbsp"],["রসুন বাটা","Garlic paste",1,"টেবিল চামচ/tbsp"],["হলুদ গুঁড়া","Turmeric",1,"চা চামচ/tsp"],["মরিচ গুঁড়া","Chilli powder",1.5,"চা চামচ/tsp"],["গরম মসলা","Garam masala",1,"চা চামচ/tsp"],["তেল","Oil",4,"টেবিল চামচ/tbsp"],["লবণ","Salt",1.5,"চা চামচ/tsp"]],steps:[["মুরগি ধুয়ে লবণ-হলুদ মাখিয়ে রাখো।","Wash chicken, marinate with salt and turmeric."],["তেলে পেঁয়াজ, আদা, রসুন কষাও।","Fry onion, ginger and garlic pastes."],["মসলা কষিয়ে মুরগি আর আলু দিয়ে ১০ মিনিট ভুনো।","Add spices, chicken and potato, fry 10 minutes."],["২ কাপ পানি দিয়ে ঢেকে ২০ মিনিট রান্না করো।","Add 2 cups water, cover, cook 20 minutes."],["গরম মসলা ছড়িয়ে নামাও।","Finish with garam masala."]]},
{id:6,n:["রুই মাছের ঝোল","Rui Fish Curry"],c:"curry",m:["bachelor","patient"],t:35,s:4,k:290,d:["মাঝারি","Medium"],col:"#ffffff",desc:["টমেটো আর ধনেপাতা দিয়ে হালকা মাছের ঝোল।","Light fish curry with tomato and coriander."],ing:[["রুই মাছ","Rui fish",600,"গ্রাম/g"],["টমেটো","Tomato",2,"টা/pc"],["পেঁয়াজ","Onion",2,"টা/pc"],["হলুদ গুঁড়া","Turmeric",1,"চা চামচ/tsp"],["মরিচ গুঁড়া","Chilli powder",1,"চা চামচ/tsp"],["জিরা গুঁড়া","Cumin powder",0.5,"চা চামচ/tsp"],["ধনেপাতা","Coriander",3,"টেবিল চামচ/tbsp"],["তেল","Oil",3,"টেবিল চামচ/tbsp"],["লবণ","Salt",1,"চা চামচ/tsp"]],steps:[["মাছে লবণ-হলুদ মাখিয়ে হালকা ভেজে নাও।","Marinate fish, fry lightly."],["তেলে পেঁয়াজ, টমেটো আর মসলা কষাও।","Fry onion, tomato and spices."],["১.৫ কাপ পানি দিয়ে ঝোল ফুটাও।","Add 1.5 cups water, bring to boil."],["মাছ দিয়ে ৮ মিনিট রান্না করো।","Add fish, cook 8 minutes."],["ধনেপাতা ছড়িয়ে পরিবেশন করো।","Garnish with coriander."]]},
{id:7,n:["মিশ্র সবজি ভাজি","Mixed Vegetable Fry"],c:"veg",m:["bachelor","student","patient"],t:20,s:3,k:140,d:["সহজ","Easy"],col:"#ffffff",desc:["মৌসুমি সবজি, কম তেলে হালকা ভাজি।","Seasonal vegetables, lightly fried."],ing:[["ফুলকপি","Cauliflower",1,"কাপ/cup"],["গাজর","Carrot",1,"টা/pc"],["বরবটি","Long beans",1,"কাপ/cup"],["আলু","Potato",1,"টা/pc"],["পেঁয়াজ","Onion",1,"টা/pc"],["হলুদ গুঁড়া","Turmeric",0.5,"চা চামচ/tsp"],["তেল","Oil",2,"টেবিল চামচ/tbsp"],["লবণ","Salt",0.75,"চা চামচ/tsp"]],steps:[["সব সবজি ছোট টুকরো করে কাটো।","Cut vegetables into small pieces."],["তেলে পেঁয়াজ ভেজে সবজি আর হলুদ দাও।","Fry onion, add vegetables and turmeric."],["ঢেকে মাঝারি আঁচে ১২ মিনিট রান্না করো, মাঝে নাড়ো।","Cover, cook 12 minutes, stir midway."],["লবণ দিয়ে আরও ৩ মিনিট ভাজো।","Add salt, fry 3 more minutes."]]},
{id:8,n:["চিকেন বিরিয়ানি","Chicken Biryani"],c:"rice",m:["student","bachelor"],t:75,s:5,k:650,d:["কঠিন","Hard"],col:"#ffffff",desc:["বন্ধুদের আড্ডার জন্য ঘরোয়া বিরিয়ানি।","Homestyle biryani for friends."],ing:[["পোলাও চাল","Polao rice",3,"কাপ/cup"],["মুরগি","Chicken",1000,"গ্রাম/g"],["আলু","Potato",4,"টা/pc"],["পেঁয়াজ বেরেস্তা","Fried onion",1,"কাপ/cup"],["টক দই","Yogurt",0.5,"কাপ/cup"],["আদা বাটা","Ginger paste",2,"টেবিল চামচ/tbsp"],["বিরিয়ানি মসলা","Biryani masala",2,"টেবিল চামচ/tbsp"],["ঘি","Ghee",3,"টেবিল চামচ/tbsp"],["তেল","Oil",4,"টেবিল চামচ/tbsp"],["লবণ","Salt",2,"চা চামচ/tsp"]],steps:[["মুরগি দই, আদা, বিরিয়ানি মসলা দিয়ে ৩০ মিনিট ম্যারিনেট করো।","Marinate chicken 30 minutes."],["আলু ভেজে তুলে রাখো, মুরগি কষিয়ে রান্না করো।","Fry potatoes, cook chicken curry."],["চাল ৭০ ভাগ সেদ্ধ করে পানি ঝরাও।","Parboil rice to 70 percent, drain."],["হাঁড়িতে চাল, মুরগি, আলু, বেরেস্তা স্তরে স্তরে সাজাও।","Layer rice, chicken, potato, fried onion."],["ঘি ছড়িয়ে ঢেকে কম আঁচে ২৫ মিনিট দম দাও।","Add ghee, steam on low 25 minutes."]]},
{id:9,n:["গরুর মাংস ভুনা","Beef Bhuna"],c:"curry",m:["bachelor"],t:90,s:5,k:520,d:["মাঝারি","Medium"],col:"#ffffff",desc:["ধীরে কষানো ঘন ঝোলের গরুর মাংস।","Slow-cooked beef in thick gravy."],ing:[["গরুর মাংস","Beef",1000,"গ্রাম/g"],["পেঁয়াজ","Onion",4,"টা/pc"],["আদা বাটা","Ginger paste",2,"টেবিল চামচ/tbsp"],["রসুন বাটা","Garlic paste",2,"টেবিল চামচ/tbsp"],["হলুদ গুঁড়া","Turmeric",1,"চা চামচ/tsp"],["মরিচ গুঁড়া","Chilli powder",2,"চা চামচ/tsp"],["গরম মসলা","Garam masala",1.5,"চা চামচ/tsp"],["তেল","Oil",5,"টেবিল চামচ/tbsp"],["লবণ","Salt",2,"চা চামচ/tsp"]],steps:[["মাংস ধুয়ে সব মসলা মাখিয়ে ২০ মিনিট রাখো।","Marinate beef with spices 20 minutes."],["তেলে পেঁয়াজ বাদামি করে মাংস দাও।","Brown onion, add beef."],["ঢেকে কম আঁচে নিজের পানিতে ৪০ মিনিট রান্না করো।","Cook covered on low 40 minutes."],["পানি শুকিয়ে এলে ভুনে তেল ছাড়া পর্যন্ত কষাও।","Reduce and fry until oil separates."],["গরম মসলা দিয়ে নামাও।","Finish with garam masala."]]},
{id:10,n:["ইলিশ ভাজা","Hilsa Fry"],c:"curry",m:["bachelor"],t:15,s:2,k:340,d:["সহজ","Easy"],col:"#ffffff",desc:["সরিষার তেলে কড়া ইলিশ ভাজা, গরম ভাত চাই।","Crisp hilsa fried in mustard oil."],ing:[["ইলিশ মাছ","Hilsa fish",4,"টুকরো/pc"],["হলুদ গুঁড়া","Turmeric",0.5,"চা চামচ/tsp"],["মরিচ গুঁড়া","Chilli powder",0.5,"চা চামচ/tsp"],["সরিষার তেল","Mustard oil",3,"টেবিল চামচ/tbsp"],["লবণ","Salt",0.75,"চা চামচ/tsp"]],steps:[["মাছে লবণ, হলুদ, মরিচ মাখাও।","Coat fish with salt and spices."],["সরিষার তেল ধোঁয়া ওঠা পর্যন্ত গরম করো।","Heat mustard oil until smoking."],["মাছ দিয়ে প্রতি পাশ ৩ মিনিট ভাজো।","Fry 3 minutes each side."],["তেলসহ গরম ভাতে পরিবেশন করো।","Serve with hot rice and the oil."]]},
{id:11,n:["লাউ চিংড়ি","Lau Chingri"],c:"veg",m:["patient","bachelor"],t:30,s:3,k:190,d:["সহজ","Easy"],col:"#ffffff",desc:["হালকা, পুষ্টিকর, রোগীর জন্যও উপযোগী।","Light and nutritious bottle gourd with prawn."],ing:[["লাউ","Bottle gourd",500,"গ্রাম/g"],["চিংড়ি","Prawn",200,"গ্রাম/g"],["পেঁয়াজ","Onion",1,"টা/pc"],["হলুদ গুঁড়া","Turmeric",0.5,"চা চামচ/tsp"],["জিরা গুঁড়া","Cumin powder",0.5,"চা চামচ/tsp"],["তেল","Oil",2,"টেবিল চামচ/tbsp"],["লবণ","Salt",0.75,"চা চামচ/tsp"]],steps:[["লাউ ছোট টুকরো করে কাটো, চিংড়ি পরিষ্কার করো।","Cut gourd, clean prawns."],["তেলে পেঁয়াজ আর মসলা কষিয়ে চিংড়ি দাও।","Fry onion, spices, add prawn."],["লাউ দিয়ে ঢেকে ১৫ মিনিট রান্না করো।","Add gourd, cover, cook 15 minutes."],["পানি শুকিয়ে এলে নামাও।","Cook until water reduces."]]},
{id:12,n:["পালং শাক ভাজি","Spinach Fry"],c:"veg",m:["patient","student"],t:12,s:2,k:90,d:["সহজ","Easy"],col:"#ffffff",desc:["রসুন ফোড়নে পালং শাক, আয়রনে ভরপুর।","Spinach with garlic, rich in iron."],ing:[["পালং শাক","Spinach",300,"গ্রাম/g"],["রসুন কুচি","Garlic chopped",5,"কোয়া/clove"],["শুকনো মরিচ","Dried chilli",2,"টা/pc"],["তেল","Oil",1,"টেবিল চামচ/tbsp"],["লবণ","Salt",0.5,"চা চামচ/tsp"]],steps:[["শাক ধুয়ে মোটা করে কাটো।","Wash and roughly chop spinach."],["তেলে রসুন আর শুকনো মরিচ ভাজো।","Fry garlic and dried chilli."],["শাক দিয়ে বড় আঁচে ৪ মিনিট নাড়ো।","Add spinach, stir on high heat 4 minutes."],["লবণ দিয়ে পানি শুকালে নামাও।","Add salt, cook off water."]]},
{id:13,n:["মুরগির স্যুপ","Chicken Soup"],c:"healthy",m:["patient","student"],t:35,s:2,k:150,d:["সহজ","Easy"],col:"#ffffff",desc:["জ্বর-সর্দিতে আরামদায়ক হালকা স্যুপ।","Comforting light soup for recovery."],ing:[["মুরগির বুকের মাংস","Chicken breast",250,"গ্রাম/g"],["গাজর","Carrot",1,"টা/pc"],["আদা কুচি","Ginger chopped",1,"চা চামচ/tsp"],["রসুন","Garlic",3,"কোয়া/clove"],["গোলমরিচ গুঁড়া","Black pepper",0.5,"চা চামচ/tsp"],["লবণ","Salt",0.75,"চা চামচ/tsp"]],steps:[["মুরগি, গাজর, আদা, রসুন ৪ কাপ পানিতে সেদ্ধ বসাও।","Boil chicken, carrot, ginger, garlic in 4 cups water."],["২৫ মিনিট কম আঁচে রান্না করো।","Simmer 25 minutes."],["মুরগি তুলে ছিঁড়ে আবার স্যুপে দাও।","Shred chicken, return to soup."],["লবণ-গোলমরিচ দিয়ে গরম পরিবেশন করো।","Season and serve hot."]]},
{id:14,n:["নরম খিচুড়ি (রোগীর জন্য)","Soft Khichuri for Patients"],c:"healthy",m:["patient"],t:35,s:2,k:310,d:["সহজ","Easy"],col:"#ffffff",desc:["কম মসলা, বেশি পানি, সহজে হজম হয়।","Low spice, soft and easy to digest."],ing:[["চাল","Rice",0.75,"কাপ/cup"],["মসুর ডাল","Red lentils",0.5,"কাপ/cup"],["গাজর","Carrot",1,"টা/pc"],["আলু","Potato",1,"টা/pc"],["হলুদ গুঁড়া","Turmeric",0.25,"চা চামচ/tsp"],["ঘি","Ghee",1,"চা চামচ/tsp"],["লবণ","Salt",0.5,"চা চামচ/tsp"]],steps:[["চাল-ডাল ধুয়ে ৫ কাপ পানি দিয়ে বসাও।","Boil rice-dal in 5 cups water."],["গাজর, আলু, হলুদ দিয়ে ২৫ মিনিট রান্না করো।","Add vegetables and turmeric, cook 25 minutes."],["নরম হয়ে এলে লবণ আর ঘি মেশাও।","When soft, add salt and ghee."],["কুসুম গরম পরিবেশন করো।","Serve warm."]]},
{id:15,n:["ডিম নুডলস","Egg Noodles"],c:"quick",m:["student","bachelor"],t:15,s:1,k:450,d:["সহজ","Easy"],col:"#ffffff",desc:["রাত জেগে পড়ার সঙ্গী, ১৫ মিনিটে তৈরি।","Late-night study companion in 15 minutes."],ing:[["নুডলস","Noodles",1,"প্যাকেট/pack"],["ডিম","Egg",1,"টা/pc"],["গাজর কুচি","Carrot julienned",0.5,"কাপ/cup"],["পেঁয়াজ","Onion",1,"টা/pc"],["সয়া সস","Soy sauce",1,"টেবিল চামচ/tbsp"],["তেল","Oil",1,"টেবিল চামচ/tbsp"]],steps:[["নুডলস সেদ্ধ করে পানি ঝরাও।","Boil noodles, drain."],["তেলে ডিম ভেজে তুলে রাখো।","Scramble egg, set aside."],["পেঁয়াজ-গাজর ভেজে নুডলস আর সয়া সস দাও।","Fry onion-carrot, add noodles and soy sauce."],["ডিম মিশিয়ে ২ মিনিট নেড়ে নামাও।","Mix egg, toss 2 minutes."]]},
{id:16,n:["দুধ পায়েস","Milk Payesh"],c:"sweet",m:["student","bachelor","patient"],t:40,s:4,k:280,d:["মাঝারি","Medium"],col:"#ffffff",desc:["ঘন দুধে চালের পায়েস, উৎসবের স্বাদ।","Rich rice pudding in thickened milk."],ing:[["দুধ","Milk",1,"লিটার/litre"],["পোলাও চাল","Polao rice",0.25,"কাপ/cup"],["চিনি","Sugar",0.5,"কাপ/cup"],["এলাচ","Cardamom",3,"টা/pc"],["কিসমিস","Raisins",2,"টেবিল চামচ/tbsp"]],steps:[["দুধ জ্বাল দিয়ে ঘন করো, মাঝে নাড়ো।","Reduce milk, stirring often."],["চাল ধুয়ে দুধে দিয়ে কম আঁচে রান্না করো।","Add washed rice, cook on low."],["চাল সেদ্ধ হলে চিনি আর এলাচ দাও।","Add sugar and cardamom when rice is soft."],["কিসমিস ছড়িয়ে ঠান্ডা করে পরিবেশন করো।","Top with raisins, serve chilled."]]}
];
const PKGS=[
{n:["ব্যাচেলর সাপ্তাহিক প্যাকেজ","Bachelor Weekly Pack"],p:"৳১,৮০০ / ৳1,800",d:["৭ দিন, দিনে ২ বেলা ঘরোয়া খাবার, ১ জনের জন্য।","7 days, 2 home-style meals a day, for 1 person."]},
{n:["ছাত্র মেস প্যাকেজ","Student Mess Pack"],p:"৳৬,৫০০ / ৳6,500",d:["৭ দিন, ৪ জনের জন্য ভাত, ডাল, সবজি আর মাছ/মুরগি।","7 days for 4 people: rice, dal, veg, fish or chicken."]},
{n:["রোগীর বিশেষ প্যাকেজ","Patient Care Pack"],p:"৳২,৪০০ / ৳2,400",d:["৭ দিন কম মসলা, কম তেলের হালকা খাবার, ১ জনের জন্য।","7 days low-spice, low-oil light meals for 1 person."]},
{n:["অনুষ্ঠান ক্যাটারিং","Event Catering"],p:"জনপ্রতি ৳৩৫০ থেকে / from ৳350 per person",d:["বিরিয়ানি, রোস্ট, সালাদ, মিষ্টি। কমপক্ষে ২০ জন।","Biryani, roast, salad, sweet. Minimum 20 guests."]}];
const DAYS=[["শনিবার","Saturday"],["রবিবার","Sunday"],["সোমবার","Monday"],["মঙ্গলবার","Tuesday"],["বুধবার","Wednesday"],["বৃহস্পতিবার","Thursday"],["শুক্রবার","Friday"]];
const T={
bn:{hero:"আজ কী রান্না হবে?",herop:"রেসিপি, বাজার লিস্ট, মিল প্ল্যান আর ক্যাটারিং, সব এক জায়গায়। ছাত্র থেকে হোটেল, সবাই এক সিস্টেমে।",bachelor:"ব্যাচেলর",student:"ছাত্র",patient:"রোগী",bd:"সহজ ও কম খরচ",sd:"ঝটপট ও পুষ্টিকর",pd:"হালকা ও কম মসলা",search:"রেসিপি খুঁজো...",recipes:"রেসিপি",all:"সব রেসিপি",min:"মিনিট",serv:"জন",kcal:"ক্যালরি",diff:"কঠিনতা",ing:"উপকরণ",steps:"রান্নার ধাপ",cook:"রান্না শুরু করো",addbazar:"বাজার লিস্টে যোগ করো",fav:"পছন্দ",home:"হোম",bazar:"বাজার",plan:"মিল প্ল্যান",more:"আরও",catering:"ক্যাটারিং",back:"ফিরে যাও",servings:"কত জনের জন্য",next:"পরের ধাপ",prev:"আগের ধাপ",finish:"রান্না শেষ",step:"ধাপ",timer:"টাইমার",start:"শুরু",pause:"থামাও",reset:"রিসেট",added:"বাজার লিস্টে যোগ হয়েছে",bazarEmpty:"বাজার লিস্ট খালি। রেসিপি থেকে উপকরণ যোগ করো।",clearDone:"কেনা হয়ে গেছে এমনগুলো মুছো",clearAll:"সব মুছো",addItem:"নিজে যোগ করো",itemName:"জিনিসের নাম",add:"যোগ করো",planTitle:"সাপ্তাহিক মিল প্ল্যান",planEmpty:"খালি",choose:"রেসিপি বাছো",pantry:"ঘরে কী আছে?",pantryP:"উপকরণ লিখে যোগ করো, যেমন ডিম, আলু",suggest:"এগুলো দিয়ে রান্না করা যায়",noSuggest:"আরও উপকরণ যোগ করলে সাজেশন আসবে।",favTitle:"পছন্দের রেসিপি",histTitle:"রান্নার ইতিহাস",histEmpty:"এখনো কিছু রান্না করোনি।",favEmpty:"পছন্দে কিছু নেই। রেসিপির হার্টে চাপ দাও।",orders:"আমার অর্ডার",orderEmpty:"কোনো অর্ডার নেই।",sample:"নমুনা প্যাকেজ, দাম আনুমানিক উদাহরণ, আসল দাম নয়।",orderNow:"অর্ডার করো",name:"তোমার নাম",phone:"মোবাইল নম্বর",address:"ঠিকানা",date:"শুরুর তারিখ",note:"বিশেষ কিছু লিখো (ঐচ্ছিক)",confirm:"অর্ডার নিশ্চিত করো",orderDone:"অর্ডার সেভ হয়েছে",status:"অপেক্ষমাণ",fillAll:"নাম, মোবাইল, ঠিকানা আর তারিখ দাও।",cooked:"রান্না সম্পন্ন, ইতিহাসে সেভ হয়েছে",about:"Rannaghor সম্পর্কে",aboutP:"ব্যাচেলর, ছাত্র ও রোগীদের জন্য সহজ রেসিপি, উপকরণ ব্যবস্থাপনা আর ক্যাটারিং সেবা এক জায়গায়। সব তথ্য তোমার ফোনেই থাকে, ইন্টারনেট লাগে না।",version:"ওয়েব সংস্করণ ২.০"},
en:{hero:"What will you cook today?",herop:"Recipes, bazar list, meal plan and catering in one place. Student to hotel, everyone in one system.",bachelor:"Bachelor",student:"Student",patient:"Patient",bd:"Easy & low cost",sd:"Quick & nutritious",pd:"Light & low spice",search:"Search recipes...",recipes:"Recipes",all:"All recipes",min:"min",serv:"servings",kcal:"kcal",diff:"Level",ing:"Ingredients",steps:"Cooking steps",cook:"Start cooking",addbazar:"Add to bazar list",fav:"Favourites",home:"Home",bazar:"Bazar",plan:"Meal plan",more:"More",catering:"Catering",back:"Back",servings:"Servings",next:"Next step",prev:"Previous",finish:"Finish cooking",step:"Step",timer:"Timer",start:"Start",pause:"Pause",reset:"Reset",added:"Added to bazar list",bazarEmpty:"Bazar list is empty. Add ingredients from a recipe.",clearDone:"Remove bought items",clearAll:"Clear all",addItem:"Add your own item",itemName:"Item name",add:"Add",planTitle:"Weekly meal plan",planEmpty:"Empty",choose:"Choose a recipe",pantry:"What is at home?",pantryP:"Type an ingredient, e.g. Egg, Potato",suggest:"You can cook these",noSuggest:"Add more ingredients to get suggestions.",favTitle:"Favourite recipes",histTitle:"Cooking history",histEmpty:"Nothing cooked yet.",favEmpty:"No favourites yet. Tap the heart on a recipe.",orders:"My orders",orderEmpty:"No orders yet.",sample:"Sample packages. Prices are estimates for example only, not real prices.",orderNow:"Order now",name:"Your name",phone:"Mobile number",address:"Address",date:"Start date",note:"Special note (optional)",confirm:"Confirm order",orderDone:"Order saved",status:"Pending",fillAll:"Please give name, mobile, address and date.",cooked:"Cooking done, saved to history",about:"About Rannaghor",aboutP:"Easy recipes, ingredient management and catering for bachelors, students and patients, all in one place. Your data stays on your phone, no internet needed.",version:"Web version 2.0"}};
let S=JSON.parse(localStorage.getItem("rannaghor")||"{}");
S.lang=S.lang||"bn";S.mode=S.mode||"bachelor";S.favs=S.favs||[];S.bazar=S.bazar||[];S.plan=S.plan||{};S.pantry=S.pantry||[];S.hist=S.hist||[];S.orders=S.orders||[];
let view={page:"home",cat:"all",q:"",recipe:null,serv:2,cookStep:0,pkg:null,planDay:null};
function save(){localStorage.setItem("rannaghor",JSON.stringify(S))}
function t(){return T[S.lang]} function L(a){return S.lang==="bn"?a[0]:a[1]}
function esc(s){return String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}
function toast(m){const e=document.getElementById("toast");e.textContent=m;e.style.display="block";clearTimeout(e._t);e._t=setTimeout(()=>e.style.display="none",2400)}

const ICON_PATHS={
home:'<path d="M4 11 12 4l8 7"/><path d="M6 10v10h12V10"/><path d="M10 20v-6h4v6"/>',
recipe:'<circle cx="10" cy="14" r="6"/><path d="M14.5 9.5 21 3"/><path d="M7 8c-1.5-2 1.5-2.5 0-5M12 8c-1.5-2 1.5-2.5 0-5"/>',
directory:'<path d="M5 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/><path d="M3 21h18"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M10 21v-4h4v4"/>',
mess:'<path d="M4 11 12 4l8 7"/><path d="M6 10v10h12V10"/><circle cx="10" cy="13" r="2"/><path d="M6.5 20c.5-2 2-3 3.5-3s3 1 3.5 3"/><circle cx="16.5" cy="13.5" r="1.6"/>',
catering:'<path d="M4 18h16"/><path d="M5 18a7 7 0 0 1 14 0"/><path d="M12 11V9"/><circle cx="12" cy="7.5" r="1.3"/><path d="M3 21h18"/>',
bazar:'<path d="M3 4h2l2.4 12.2a1.8 1.8 0 0 0 1.8 1.4h8.9a1.8 1.8 0 0 0 1.8-1.4L21.5 8H6"/><circle cx="10" cy="21" r="1.2"/><circle cx="18" cy="21" r="1.2"/>',
platform:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.7 2.6 4 5.6 4 9s-1.3 6.4-4 9c-2.7-2.6-4-5.6-4-9s1.3-6.4 4-9Z"/><circle cx="12" cy="12" r="1.6" fill="#F08630" stroke="none"/>',
company:'<path d="M4 21V6a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v15"/><path d="M17 10h2a1 1 0 0 1 1 1v10"/><path d="M2 21h20"/><path d="M8 8h2M12 8h1M8 12h2M12 12h1M9 21v-4h3v4"/>',
student:'<path d="M2 9 12 4l10 5-10 5Z"/><path d="M6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5"/><path d="M22 9v6"/>',
bachelor:'<circle cx="10" cy="14" r="6"/><path d="M14.5 9.5 21 3"/><circle cx="10" cy="14" r="2.2"/>',
patient:'<path d="M12 20.5S4 15.5 4 9.8A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8 2.8c0 5.7-8 10.7-8 10.7Z"/><path d="M6.5 12h3l1.5-3 2 5 1.5-2h3"/>',
family:'<circle cx="9" cy="8" r="3.2"/><path d="M3.5 20c.6-3.4 2.8-5 5.5-5s4.9 1.6 5.5 5"/><circle cx="17" cy="9" r="2.6"/><path d="M16 15.2c2.3.2 4 1.8 4.5 4.8"/>',
hotel:'<path d="M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16"/><path d="M3 21h18"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2"/><path d="M10 21v-4h4v4"/><path d="M12 3v2"/>',
shop:'<path d="M4 10v10h16V10"/><path d="M3 6l1.5-3h15L21 6c0 2-1.6 3.5-3.5 3.5S14 8 12 8 8.5 9.5 6.5 9.5 3 8 3 6Z"/><path d="M9 20v-6h6v6"/>',
calendar:'<rect x="3.5" y="5" width="17" height="16" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M7.5 14h3M7.5 17.5h6"/>',
box:'<path d="M12 3 4 7v10l8 4 8-4V7Z"/><path d="M4 7l8 4 8-4M12 11v10"/><path d="M8 5l8 4"/>',
plus:'<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
heart:'<path d="M12 20.5S4 15.5 4 9.8A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8 2.8c0 5.7-8 10.7-8 10.7Z"/>',
check:'<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.7 2.7L16.5 9"/>',
square:'<rect x="5" y="5" width="14" height="14" rx="2"/>',
pin:'<path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z"/><circle cx="12" cy="10" r="2.6"/>',
alert:'<path d="M12 3 2.8 20h18.4Z"/><path d="M12 10v5"/><circle cx="12" cy="17.6" r=".6" fill="#F08630"/>',
ban:'<circle cx="12" cy="12" r="9"/><path d="m6 6 12 12"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
back:'<path d="M15 5l-7 7 7 7"/>',
close:'<path d="m6 6 12 12M18 6 6 18"/>',
info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><circle cx="12" cy="7.6" r=".7" fill="#F08630"/>',
mail:'<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="m4 7 8 6 8-6"/>',
help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.2A2.7 2.7 0 1 1 12 13v1.5"/><circle cx="12" cy="17.4" r=".7" fill="#F08630"/>',
partner:'<circle cx="8.5" cy="8.5" r="3"/><path d="M3 20c.6-3.4 2.8-5 5.5-5 1.4 0 2.7.5 3.7 1.4"/><path d="m14.5 14.5 2 2a2.1 2.1 0 0 0 3 0l1.5-1.5a2.1 2.1 0 0 0 0-3l-2-2"/><path d="m12 17 2.5-2.5"/>',
briefcase:'<rect x="3" y="7.5" width="18" height="12.5" rx="2"/><path d="M9 7.5V6a3 3 0 0 1 3-3v0a3 3 0 0 1 3 3v1.5"/><path d="M3 13h18"/>',
press:'<path d="M4 5h13v15H6a2 2 0 0 1-2-2Z"/><path d="M17 9h2a1 1 0 0 1 1 1v8a2 2 0 0 1-2 2"/><path d="M7.5 9h6M7.5 13h6M7.5 17h4"/>',
shield:'<path d="M12 3 5 5.8v5.4c0 4.6 3 7.8 7 9.8 4-2 7-5.2 7-9.8V5.8Z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
lock:'<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/><circle cx="12" cy="15.5" r="1.4"/>',
file:'<path d="M6 2.5h8L19 7.5v14H6Z"/><path d="M14 2.5v5h5"/><path d="M9 13h6M9 17h6"/>',
refund:'<path d="M4.5 9a8 8 0 1 1-1 6"/><path d="M4 4v5h5"/><path d="M12 8v5l3 2"/>'
};
function icon(name){return `<span class="ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#F08630" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICON_PATHS[name]||ICON_PATHS.recipe}</svg></span>`}
function dishSVG(r,big){return `<svg viewBox="0 0 100 100"><circle cx="50" cy="56" r="34" fill="#fff"/><circle cx="50" cy="56" r="26" fill="${r.col}"/><path d="M32 52a18 14 0 0 1 36 0Z" fill="#F08630" opacity=".85"/><circle cx="42" cy="48" r="4" fill="#1e9e62"/><circle cx="58" cy="50" r="4" fill="#d64545"/><circle cx="50" cy="42" r="3.5" fill="#F08630"/><path d="M38 24c-3 4 3 5 0 9M52 20c-3 4 3 5 0 9M65 24c-3 4 3 5 0 9" stroke="#f2a56b" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>`}
function card(r){const fav=S.favs.includes(r.id);return `<div class="card" onclick="openRecipe(${r.id})"><div class="thumb" style="background:#ffffff;border-bottom:1px solid #d9d9d9">${dishSVG(r)}<button class="fav ${fav?"on":""}" onclick="event.stopPropagation();toggleFav(${r.id})">${icon("heart")}</button></div><div class="cbody"><b>${L(r.n)}</b><div class="meta">${icon("clock")}${r.t} ${t().min} · ${r.s} ${t().serv} · ${r.k} ${t().kcal}</div><div class="tags">${r.m.map(m=>`<span class="tag">${t()[m]}</span>`).join("")}</div></div></div>`}
function toggleLang(){S.lang=S.lang==="bn"?"en":"bn";save();render()}
function toggleFav(id){S.favs=S.favs.includes(id)?S.favs.filter(x=>x!==id):[...S.favs,id];save();render()}
function setMode(m){S.mode=m;save();render()}
function setCat(c){view.cat=c;render()}
const PAGE_FILES={home:"index.html",recipes:"recipes.html",directory:"directory.html",mess:"mess.html",catering:"catering.html",bazar:"bazar.html",platform:"platform.html",pro:"pro.html",company:"company.html",about:"about.html",contact:"contact.html",help:"help.html",privacy:"privacy.html",terms:"terms.html",partner:"partner.html",plan:"bazar.html#plan",diet:"platform.html#diet",tracking:"directory.html#tracking",addbiz:"partner.html#addbiz",more:"company.html"};
function go(p){if(p==="company"&&view.company&&PAGE_FILES[view.company]){location.href=PAGE_FILES[view.company];return}const f=PAGE_FILES[p];if(f){location.href=f;return}view.page=p;view.recipe=null;view.pkg=null;window.scrollTo(0,0);render()}
function openRecipe(id){view.recipe=R.find(r=>r.id===id);view.serv=view.recipe.s;view.page="recipe";window.scrollTo(0,0);render()}
function qty(q){return (Math.round(q*100)/100).toString()}
function homeHTML(){
 let list=R.filter(r=>r.m.includes(S.mode));
 if(view.cat!=="all")list=list.filter(r=>r.c===view.cat);
 if(view.q)list=list.filter(r=>(r.n[0]+r.n[1]).toLowerCase().includes(view.q.toLowerCase()));
 const sug=pantrySuggest();
 return `<div class="hero"><h1>${t().hero}</h1><p>${t().herop}</p></div>
 <button class="btn" onclick="go('platform')">${icon("platform")}${pt().platform} · ${pt().dir}</button>
 <div class="modes">${[["bachelor","bachelor",t().bd],["student","student",t().sd],["patient","patient",t().pd]].map(([m,ic,d])=>`<div class="mode ${S.mode===m?"on":""}" onclick="setMode('${m}')">${icon(ic)}<b>${t()[m]}</b><span>${d}</span></div>`).join("")}</div>
 <input class="search" placeholder="${t().search}" value="${esc(view.q)}" oninput="view.q=this.value;renderList()">
 <div class="chips">${CATS.map(c=>`<button class="chip ${view.cat===c[0]?"on":""}" onclick="setCat('${c[0]}')">${S.lang==="bn"?c[1]:c[2]}</button>`).join("")}</div>
 <div id="rlist">${listHTML(list)}</div>
 <h2 class="sec">${t().pantry}</h2><div class="panel"><div style="display:flex;gap:9px"><input type="text" id="pantryIn" placeholder="${t().pantryP}" style="margin:0"><button class="addbtn" onclick="addPantry()">${t().add}</button></div>
 <div class="pantrytags">${S.pantry.map((p,i)=>`<span class="ptag">${esc(p)}<button onclick="S.pantry.splice(${i},1);save();render()">${icon("close")}</button></span>`).join("")}</div>
 <h3>${t().suggest}</h3>${sug.length?`<div class="grid">${sug.map(card).join("")}</div>`:`<p class="note">${t().noSuggest}</p>`}</div>`}
function listHTML(list){return list.length?`<div class="grid">${list.map(card).join("")}</div>`:`<div class="empty">${S.lang==="bn"?"কোনো রেসিপি পাওয়া যায়নি।":"No recipes found."}</div>`}
function renderList(){let list=R.filter(r=>r.m.includes(S.mode));if(view.cat!=="all")list=list.filter(r=>r.c===view.cat);if(view.q)list=list.filter(r=>(r.n[0]+r.n[1]).toLowerCase().includes(view.q.toLowerCase()));document.getElementById("rlist").innerHTML=listHTML(list)}
function pantrySuggest(){if(!S.pantry.length)return[];const p=S.pantry.map(x=>x.toLowerCase());return R.map(r=>({r,hit:r.ing.filter(i=>p.some(x=>(i[0]+i[1]).toLowerCase().includes(x)||x.includes(i[1].toLowerCase()))).length})).filter(x=>x.hit>=2).sort((a,b)=>b.hit-a.hit).slice(0,4).map(x=>x.r)}
function addPantry(){const v=document.getElementById("pantryIn").value.trim();if(!v)return;v.split(",").forEach(x=>{x=x.trim();if(x&&!S.pantry.includes(x))S.pantry.push(x)});save();render()}
function recipeHTML(r){const fav=S.favs.includes(r.id);const f=view.serv/r.s;
 return `<button class="back" onclick="go('home')">${icon("back")}${t().back}</button>
 <div class="bigthumb" style="background:#ffffff;border:1px solid #d9d9d9">${dishSVG(r,1)}</div>
 <h1 style="margin:0 0 6px;font-size:26px">${L(r.n)}</h1><p class="note" style="font-size:15px">${L(r.desc)}</p>
 <div class="statgrid"><div class="stat"><b>${r.t}</b><span>${t().min}</span></div><div class="stat"><b>${r.s}</b><span>${t().serv}</span></div><div class="stat"><b>${r.k}</b><span>${t().kcal}</span></div><div class="stat"><b>${L(r.d)}</b><span>${t().diff}</span></div></div>
 <div class="panel"><h3>${t().servings}</h3><div class="stepper"><button onclick="view.serv=Math.max(1,view.serv-1);render()">-</button><b>${view.serv} ${t().serv}</b><button onclick="view.serv=Math.min(20,view.serv+1);render()">+</button></div></div>
 <div class="panel"><h3>${t().ing}</h3>${r.ing.map(i=>`<div class="item"><span class="grow">${S.lang==="bn"?i[0]:i[1]}</span><b>${qty(i[2]*f)} ${i[3]}</b></div>`).join("")}</div>
 <button class="btn alt" onclick="addToBazar(${r.id})">${icon("bazar")}${t().addbazar}</button>
 <div class="rowbtns"><button class="btn" onclick="startCook(${r.id})">${icon("recipe")}${t().cook}</button><button class="btn alt" onclick="toggleFav(${r.id})">${icon("heart")} ${t().fav}</button></div>
 <div class="panel"><h3>${t().steps}</h3><ol class="steps">${r.steps.map(s=>`<li>${L(s)}</li>`).join("")}</ol></div>`}
function addToBazar(id){const r=R.find(x=>x.id===id);const f=view.serv/r.s;r.ing.forEach(i=>{const name=S.lang==="bn"?i[0]:i[1];const ex=S.bazar.find(b=>b.name===name&&!b.done);if(ex)ex.qty=qty(parseFloat(ex.qty)+i[2]*f)+" "+i[3];else S.bazar.push({name,qty:qty(i[2]*f)+" "+i[3],done:false,from:L(r.n)})});save();toast(t().added)}
let timerSec=0,timerInt=null;
function startCook(id){view.recipe=R.find(r=>r.id===id);view.cookStep=0;view.page="cook";timerSec=0;clearInterval(timerInt);timerInt=null;window.scrollTo(0,0);render()}
function cookHTML(r){const total=r.steps.length;const i=view.cookStep;
 return `<button class="back" onclick="openRecipe(${r.id})">${icon("back")}${t().back}</button><h1 style="font-size:23px;margin:0">${L(r.n)}</h1>
 <div class="progress"><i style="width:${(i+1)/total*100}%"></i></div>
 <div class="cookstep"><div class="n">${t().step} ${i+1} / ${total}</div><p>${L(r.steps[i])}</p>
 <div class="note">${t().timer}</div><div class="timer" id="timer">${fmt(timerSec)}</div>
 <div class="rowbtns"><button class="btn green" onclick="toggleTimer()" id="timerBtn">${timerInt?t().pause:t().start}</button><button class="btn alt" onclick="timerSec=0;document.getElementById('timer').textContent=fmt(0)">${t().reset}</button></div></div>
 <div class="rowbtns"><button class="btn alt" ${i===0?"disabled":""} onclick="view.cookStep--;render()">${t().prev}</button>
 ${i<total-1?`<button class="btn" onclick="view.cookStep++;render()">${t().next}</button>`:`<button class="btn green" onclick="finishCook(${r.id})">${icon("check")}${t().finish}</button>`}</div>`}
function fmt(s){return String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0")}
function toggleTimer(){if(timerInt){clearInterval(timerInt);timerInt=null}else{timerInt=setInterval(()=>{timerSec++;const e=document.getElementById("timer");if(e)e.textContent=fmt(timerSec);else{clearInterval(timerInt);timerInt=null}},1000)}render()}
function finishCook(id){clearInterval(timerInt);timerInt=null;S.hist.unshift({id,at:new Date().toLocaleDateString(S.lang==="bn"?"bn-BD":"en-GB")});save();toast(t().cooked);location.href="recipes.html"}
function bazarHTML(){return `<h1 style="font-size:24px;margin:4px 0 14px">${icon("bazar")}${t().bazar}</h1>
 <div class="panel"><h3>${t().addItem}</h3><div style="display:flex;gap:9px"><input type="text" id="bazarIn" placeholder="${t().itemName}" style="margin:0"><button class="addbtn" onclick="addBazarItem()">${t().add}</button></div></div>
 ${S.bazar.length?`<div class="panel">${S.bazar.map((b,i)=>`<div class="item ${b.done?"done":""}"><input type="checkbox" ${b.done?"checked":""} onchange="S.bazar[${i}].done=this.checked;save();render()"><span class="grow">${esc(b.name)}<br><small class="note">${esc(b.qty||"")} ${b.from?"· "+esc(b.from):""}</small></span><button class="del" onclick="S.bazar.splice(${i},1);save();render()">${icon("close")}</button></div>`).join("")}</div>
 <button class="btn alt" onclick="S.bazar=S.bazar.filter(b=>!b.done);save();render()">${t().clearDone}</button>
 <button class="btn alt" onclick="S.bazar=[];save();render()">${t().clearAll}</button>`:`<div class="empty">${t().bazarEmpty}</div>`}`}
function addBazarItem(){const v=document.getElementById("bazarIn").value.trim();if(!v)return;S.bazar.push({name:v,qty:"",done:false});save();render()}
function planHTML(){return `<h1 style="font-size:24px;margin:4px 0 14px">${icon("calendar")}${t().planTitle}</h1><div class="panel">
 ${DAYS.map((d,i)=>{const r=R.find(x=>x.id===S.plan[i]);return `<div class="dayrow"><b>${L(d)}</b><span class="grow">${r?L(r.n):`<span class="note">${t().planEmpty}</span>`}</span>${r?`<button class="del" onclick="delete S.plan[${i}];save();render()">${icon("close")}</button>`:""}<button class="addbtn" onclick="view.planDay=${i};render()">${r?(S.lang==="bn"?"বদলাও":"Change"):t().add}</button></div>`}).join("")}</div>
 ${view.planDay!==null&&view.planDay!==undefined?`<div class="panel"><h3>${L(DAYS[view.planDay])} · ${t().choose}</h3><div class="grid">${R.map(r=>`<div class="card" onclick="S.plan[${view.planDay}]=${r.id};view.planDay=null;save();render()"><div class="thumb" style="background:#ffffff;border-bottom:1px solid #d9d9d9">${dishSVG(r)}</div><div class="cbody"><b>${L(r.n)}</b><div class="meta">${icon("clock")}${r.t} ${t().min}</div></div></div>`).join("")}</div><button class="btn alt" onclick="view.planDay=null;render()">${icon("back")}${t().back}</button></div>`:""}`}
function cateringHTML(){if(view.pkg!==null&&view.pkg!==undefined){const p=PKGS[view.pkg];
  return `<button class="back" onclick="view.pkg=null;render()">${icon("back")}${t().back}</button><h1 style="font-size:23px;margin:0 0 8px">${L(p.n)}</h1><p class="note">${L(p.d)}</p><p class="price" style="font-size:22px;font-weight:800;color:var(--orange)">${p.p}</p><p class="note">${t().sample}</p>
  <div class="panel"><label>${t().name}</label><input type="text" id="oName"><label>${t().phone}</label><input type="tel" id="oPhone"><label>${t().address}</label><input type="text" id="oAddr"><label>${t().date}</label><input type="date" id="oDate"><label>${t().note}</label><textarea id="oNote" rows="2"></textarea>
  <button class="btn" onclick="placeOrder()">${t().confirm}</button></div>`}
 return `<h1 style="font-size:24px;margin:4px 0 8px">${icon("catering")}${t().catering}</h1><p class="note">${t().sample}</p>
 ${PKGS.map((p,i)=>`<div class="panel pkg"><h3>${L(p.n)}</h3><p class="note">${L(p.d)}</p><div class="price">${p.p}</div><button class="btn" onclick="view.pkg=${i};window.scrollTo(0,0);render()">${t().orderNow}</button></div>`).join("")}
 <h2 class="sec">${t().orders}</h2>${S.orders.length?`<div class="panel">${S.orders.map((o,i)=>`<div class="item"><span class="grow"><b>#${S.orders.length-i} ${esc(o.pkg)}</b><br><small class="note">${esc(o.date)} · ${esc(o.name)} · ${esc(o.phone)}</small></span><span class="tag">${t().status}</span></div>`).join("")}</div>`:`<div class="empty">${t().orderEmpty}</div>`}`}
function placeOrder(){const name=document.getElementById("oName").value.trim(),phone=document.getElementById("oPhone").value.trim(),addr=document.getElementById("oAddr").value.trim(),date=document.getElementById("oDate").value,note=document.getElementById("oNote").value.trim();
 if(!name||!phone||!addr||!date){toast(t().fillAll);return}
 S.orders.unshift({pkg:L(PKGS[view.pkg].n),name,phone,addr,date,note});save();view.pkg=null;toast(t().orderDone);render()}
function moreHTML(){const favs=R.filter(r=>S.favs.includes(r.id));
 return `<h1 style="font-size:24px;margin:4px 0 14px">${t().more}</h1>
 <h2 class="sec">${icon("heart")}${t().favTitle}</h2>${favs.length?`<div class="grid">${favs.map(card).join("")}</div>`:`<div class="empty">${t().favEmpty}</div>`}
 <h2 class="sec">${icon("recipe")}${t().histTitle}</h2>${S.hist.length?`<div class="panel">${S.hist.map(h=>{const r=R.find(x=>x.id===h.id);return r?`<div class="item" onclick="openRecipe(${r.id})"><span class="grow">${L(r.n)}</span><small class="note">${esc(h.at)}</small></div>`:""}).join("")}</div>`:`<div class="empty">${t().histEmpty}</div>`}
 <button class="btn" onclick="go('platform')">${icon("platform")}${pt().platform}</button><button class="btn alt" onclick="go('plan')">${icon("calendar")}${t().plan}</button><button class="btn" onclick="go('catering')">${icon("catering")}${t().catering}</button>
 ${companySectionHTML()}
 <div class="panel"><h3>${t().about}</h3><p class="note" style="font-size:14.5px">${t().aboutP}</p><p class="note">${t().version} · Rannaghor</p></div>`}

function navHTML(active){const bn2=S.lang==="bn";const items=[["index.html","home",t().home],["recipes.html","recipe",t().recipes],["directory.html","directory",bn2?"ডিরেক্টরি":"Directory"],["mess.html","mess",bn2?"মেস":"Mess"],["catering.html","catering",t().catering],["bazar.html","bazar",t().bazar],["platform.html","platform",pt().platform],["pro.html","platform","Pro"],["company.html","company",bn2?"কোম্পানি":"Company"]];
const cur=(location.pathname.split("/").pop()||"index.html");return items.map(x=>`<a href="${x[0]}" class="${cur===x[0]?"on":""}" ${cur===x[0]?'aria-current="page"':""}>${icon(x[1])}${x[2]}</a>`).join("")}

function pageHeadHTML(h){const bn2=S.lang==="bn";return `<div class="pagehead"><h1>${icon(h[2]||"home")} ${bn2?h[0]:h[1]}</h1><p>${bn2?h[3]:h[4]}</p></div>`}
function render(){
 document.documentElement.lang=S.lang;
 document.getElementById("langbtn").textContent=S.lang==="bn"?"English":"বাংলা";
 const pages={platform:platformHTML,directory:directoryHTML,mess:messHTML,diet:dietHTML,tracking:trackingHTML,addbiz:addBizHTML,home:homeHTML,recipe:()=>recipeHTML(view.recipe),cook:()=>cookHTML(view.recipe),bazar:bazarHTML,plan:planHTML,catering:cateringHTML,more:moreHTML,company:companyHTML};
 document.getElementById("app").innerHTML=(window.PAGE&&window.PAGE.head?pageHeadHTML(window.PAGE.head):"")+(pages[view.page]||homeHTML)()+(view.page==="bazar"?planHTML():"")+(view.page==="mess"?messProHTML():"")+(view.page==="catering"?cateringProHTML():"")+footerHTML();
 const bn=S.lang==="bn";const nav=[["home","home",t().home],["home","recipe",t().recipes],["directory","directory",bn?"ডিরেক্টরি":"Directory"],["mess","mess",bn?"মেস":"Mess"],["catering","catering",t().catering],["bazar","bazar",t().bazar],["platform","platform",pt().platform],["more","company",bn?"কোম্পানি":"Company"]];
 document.getElementById("nav").innerHTML=navHTML();
}
// ===== Rannaghor Bangladesh Platform v1.1 (offline) =====
S.role=S.role||"student";S.businesses=S.businesses||[];S.cart=S.cart||[];S.porders=S.porders||[];
S.mess=S.mess||{members:[],bazar:0};S.diet=S.diet||{cond:"general"};
const ROLES=[["student","student","ছাত্র","Student"],["bachelor","bachelor","ব্যাচেলর","Bachelor"],["patient","patient","রোগী","Patient"],["family","family","পরিবার","Family"],["hotel","hotel","হোটেল","Hotel"],["shop","shop","ছোট দোকান","Small shop"],["catering","catering","ক্যাটারিং","Catering"],["mess","mess","মেস ম্যানেজার","Mess manager"]];
const DISTRICTS=["Dhaka","Gazipur","Narayanganj","Tangail","Kishoreganj","Manikganj","Munshiganj","Narsingdi","Faridpur","Gopalganj","Madaripur","Rajbari","Shariatpur","Chattogram","Cox's Bazar","Cumilla","Feni","Noakhali","Lakshmipur","Chandpur","Brahmanbaria","Rangamati","Khagrachhari","Bandarban","Khulna","Jashore","Satkhira","Bagerhat","Chuadanga","Jhenaidah","Kushtia","Magura","Meherpur","Narail","Rajshahi","Bogura","Joypurhat","Naogaon","Natore","Chapainawabganj","Pabna","Sirajganj","Barishal","Barguna","Bhola","Jhalokathi","Patuakhali","Pirojpur","Sylhet","Habiganj","Moulvibazar","Sunamganj","Rangpur","Dinajpur","Gaibandha","Kurigram","Lalmonirhat","Nilphamari","Panchagarh","Thakurgaon","Mymensingh","Jamalpur","Netrokona","Sherpur"];
const LISTINGS=[
{id:"s1",type:"hotel",sample:1,name:["নমুনা হোটেল ঢাকা","Sample Hotel Dhaka"],dist:"Dhaka",area:["মিরপুর","Mirpur"],menu:[[["ভাত+ডাল+সবজি সেট","Rice+dal+veg set"],90],[["মুরগির ঝোল সেট","Chicken curry set"],160],[["মাছের ঝোল সেট","Fish curry set"],180]]},
{id:"s2",type:"hotel",sample:1,name:["নমুনা হোটেল চট্টগ্রাম","Sample Hotel Chattogram"],dist:"Chattogram",area:["আগ্রাবাদ","Agrabad"],menu:[[["খিচুড়ি সেট","Khichuri set"],120],[["গরুর ভুনা সেট","Beef bhuna set"],220]]},
{id:"s3",type:"hotel",sample:1,name:["নমুনা হোটেল রাজশাহী","Sample Hotel Rajshahi"],dist:"Rajshahi",area:["সাহেব বাজার","Shaheb Bazar"],menu:[[["ডিম ভাজি সেট","Egg fry set"],80],[["সবজি খিচুড়ি","Veg khichuri"],110]]},
{id:"s4",type:"shop",sample:1,name:["নমুনা মুদি দোকান ঢাকা","Sample Grocery Dhaka"],dist:"Dhaka",area:["উত্তরা","Uttara"],menu:[[["চাল ৫ কেজি","Rice 5kg"],360],[["মসুর ডাল ১ কেজি","Masoor dal 1kg"],140],[["ডিম ১ ডজন","Eggs 1 dozen"],150],[["তেল ১ লিটার","Oil 1 litre"],190]]},
{id:"s5",type:"shop",sample:1,name:["নমুনা মুদি দোকান খুলনা","Sample Grocery Khulna"],dist:"Khulna",area:["সোনাডাঙ্গা","Sonadanga"],menu:[[["আলু ২ কেজি","Potato 2kg"],90],[["পেঁয়াজ ১ কেজি","Onion 1kg"],110],[["মুরগি ১ কেজি","Chicken 1kg"],280]]},
{id:"s6",type:"shop",sample:1,name:["নমুনা মুদি দোকান সিলেট","Sample Grocery Sylhet"],dist:"Sylhet",area:["জিন্দাবাজার","Zindabazar"],menu:[[["রুই মাছ ১ কেজি","Rui fish 1kg"],380],[["সবজি প্যাক ২ কেজি","Veg pack 2kg"],160]]},
{id:"s7",type:"catering",sample:1,name:["নমুনা ক্যাটারিং ঢাকা","Sample Catering Dhaka"],dist:"Dhaka",area:["ধানমন্ডি","Dhanmondi"],menu:[[["বিরিয়ানি জনপ্রতি","Biryani per person"],350],[["রোস্ট জনপ্রতি","Roast per person"],180],[["মিষ্টি জনপ্রতি","Sweet per person"],60]]},
{id:"s8",type:"catering",sample:1,name:["নমুনা ক্যাটারিং বরিশাল","Sample Catering Barishal"],dist:"Barishal",area:["সদর রোড","Sadar Road"],menu:[[["খিচুড়ি জনপ্রতি","Khichuri per person"],200],[["মাছ জনপ্রতি","Fish per person"],220]]},
{id:"s9",type:"catering",sample:1,name:["নমুনা ক্যাটারিং রংপুর","Sample Catering Rangpur"],dist:"Rangpur",area:["জাহাজ কোম্পানি মোড়","Jahaj Company Mor"],menu:[[["পোলাও জনপ্রতি","Polao per person"],280],[["মুরগি জনপ্রতি","Chicken per person"],200]]},
{id:"s10",type:"mess",sample:1,name:["নমুনা ছাত্র মেস ঢাকা","Sample Student Mess Dhaka"],dist:"Dhaka",area:["মোহাম্মদপুর","Mohammadpur"],menu:[[["মাসিক খাবার জনপ্রতি","Monthly meals per person"],3500],[["সাপ্তাহিক খাবার জনপ্রতি","Weekly meals per person"],950]]},
{id:"s11",type:"mess",sample:1,name:["নমুনা ব্যাচেলর মেস গাজীপুর","Sample Bachelor Mess Gazipur"],dist:"Gazipur",area:["টঙ্গী","Tongi"],menu:[[["মাসিক খাবার জনপ্রতি","Monthly meals per person"],3200]]},
{id:"s12",type:"mess",sample:1,name:["নমুনা ছাত্রী মেস কুমিল্লা","Sample Student Mess Cumilla"],dist:"Cumilla",area:["কান্দিরপাড়","Kandirpar"],menu:[[["মাসিক খাবার জনপ্রতি","Monthly meals per person"],3300],[["সাপ্তাহিক খাবার জনপ্রতি","Weekly meals per person"],900]]}];
const PT={bn:{platform:"বাংলাদেশ প্ল্যাটফর্ম",role:"তুমি কে?",dir:"হোটেল, দোকান, ক্যাটারিং, মেস",all:"সব",hotel:"হোটেল",shop:"ছোট দোকান",catering:"ক্যাটারিং",mess:"মেস",sample:"নমুনা",sampleNote:"এগুলো নমুনা তালিকা, দাম আনুমানিক উদাহরণ, আসল ব্যবসা বা আসল দাম নয়।",district:"সব জেলা (৬৪)",addBiz:"আমার ব্যবসা যোগ করো",myBiz:"আমার ব্যবসা",cart:"ঝুড়ি",orderReq:"অর্ডার অনুরোধ পাঠাও",total:"মোট",tracking:"অর্ডার ট্র্যাকিং",steps:["অনুরোধ পাঠানো","গ্রহণ করা হয়েছে","প্রস্তুত হচ্ছে","পথে আছে","পৌঁছেছে"],advance:"পরের ধাপে নাও (নমুনা)",cancel:"বাতিল",messMgr:"মেস ম্যানেজার",member:"সদস্যের নাম",meals:"মিল সংখ্যা",deposit:"জমা (টাকা)",bazarCost:"মোট বাজার খরচ (টাকা)",mealRate:"মিল রেট",bill:"বিল",due:"বাকি/ফেরত",diet:"রোগীর ডায়েট প্ল্যান",cond:"অবস্থা বাছো",avoid:"যা এড়িয়ে চলবে",warn:"সতর্কতা",rec:"উপযোগী রেসিপি",empty:"কিছু নেই।",saved:"সেভ হয়েছে",bizName:"ব্যবসার নাম",area:"এলাকা",item:"আইটেমের নাম",price:"দাম (টাকা)",type:"ধরন",phone:"মোবাইল",address:"ঠিকানা",name:"তোমার নাম",fill:"সব ঘর পূরণ করো।",remove:"মুছো",searchDir:"নাম বা এলাকা খুঁজো..."},
en:{platform:"Bangladesh Platform",role:"Who are you?",dir:"Hotels, shops, catering, mess",all:"All",hotel:"Hotel",shop:"Small shop",catering:"Catering",mess:"Mess",sample:"Sample",sampleNote:"These are sample listings. Prices are estimates for example only, not real businesses or real prices.",district:"All districts (64)",addBiz:"Add my business",myBiz:"My business",cart:"Cart",orderReq:"Send order request",total:"Total",tracking:"Order tracking",steps:["Request sent","Accepted","Preparing","On the way","Delivered"],advance:"Move to next step (demo)",cancel:"Cancel",messMgr:"Mess manager",member:"Member name",meals:"Meals",deposit:"Deposit (BDT)",bazarCost:"Total bazar cost (BDT)",mealRate:"Meal rate",bill:"Bill",due:"Due / refund",diet:"Patient diet plan",cond:"Choose condition",avoid:"Foods to avoid",warn:"Warning",rec:"Suitable recipes",empty:"Nothing here.",saved:"Saved",bizName:"Business name",area:"Area",item:"Item name",price:"Price (BDT)",type:"Type",phone:"Mobile",address:"Address",name:"Your name",fill:"Please fill all fields.",remove:"Remove",searchDir:"Search name or area..."}};
function pt(){return PT[S.lang]}
view.ptype=view.ptype||"all";view.pdist=view.pdist||"";view.pq=view.pq||"";view.listing=null;
function allListings(){return [...S.businesses,...LISTINGS]}
function platformHTML(){
 return `<h1 style="font-size:24px;margin:4px 0 6px">${icon("platform")}${pt().platform}</h1><p class="note">${pt().sampleNote}</p>
 <h2 class="sec">${pt().role}</h2><div class="rolegrid">${ROLES.map(([id,ic,bn,en])=>`<div class="mode ${S.role===id?"on":""}" onclick="S.role='${id}';if(['bachelor','student','patient'].includes('${id}'))S.mode='${id}';save();render()">${icon(ic)}<b>${S.lang==="bn"?bn:en}</b></div>`).join("")}</div>
 <button class="btn" onclick="go('directory')">${icon("directory")}${pt().dir}</button>
 <div class="rowbtns"><button class="btn alt" onclick="go('mess')">${icon("mess")}${pt().messMgr}</button><button class="btn alt" onclick="go('diet')">${icon("patient")}${pt().diet}</button></div>
 <div class="rowbtns"><button class="btn alt" onclick="go('tracking')">${icon("box")}${pt().tracking} (${S.porders.length})</button><button class="btn alt" onclick="go('addbiz')">${icon("plus")}${pt().addBiz}</button></div>
 <div class="rowbtns"><button class="btn alt" onclick="go('plan')">${icon("calendar")}${t().plan}</button><button class="btn alt" onclick="go('catering')">${icon("catering")}${t().catering}</button></div>`}
function directoryHTML(){
 if(view.listing){const l=allListings().find(x=>x.id===view.listing);if(l)return listingHTML(l)}
 let list=allListings();
 if(view.ptype!=="all")list=list.filter(l=>l.type===view.ptype);
 if(view.pdist)list=list.filter(l=>l.dist===view.pdist);
 if(view.pq)list=list.filter(l=>(l.name[0]+l.name[1]+l.area[0]+l.area[1]+l.dist).toLowerCase().includes(view.pq.toLowerCase()));
 return `<button class="back" onclick="go('platform')">${icon("back")}${t().back}</button><h1 style="font-size:23px;margin:0 0 8px">${pt().dir}</h1><p class="note">${pt().sampleNote}</p>
 <input class="search" placeholder="${pt().searchDir}" value="${esc(view.pq)}" oninput="view.pq=this.value;render()">
 <select onchange="view.pdist=this.value;render()"><option value="">${pt().district}</option>${DISTRICTS.map(d=>`<option ${view.pdist===d?"selected":""}>${d}</option>`).join("")}</select>
 <div class="chips">${[["all",pt().all],["hotel",pt().hotel],["shop",pt().shop],["catering",pt().catering],["mess",pt().mess]].map(([id,label])=>`<button class="chip ${view.ptype===id?"on":""}" onclick="view.ptype='${id}';render()">${label}</button>`).join("")}</div>
 ${list.length?list.map(l=>`<div class="panel" onclick="view.listing='${l.id}';window.scrollTo(0,0);render()"><h3>${L(l.name)} <span class="tag">${l.sample?pt().sample:pt().myBiz}</span> <span class="tag">${icon(l.type)}${pt()[l.type]}</span></h3><p class="note">${icon("pin")}${L(l.area)}, ${l.dist}</p><p class="note">${l.menu.map(m=>L(m[0])+" ৳"+m[1]).join(" · ")}</p></div>`).join(""):`<div class="empty">${pt().empty}</div>`}
 ${cartHTML()}`}
function listingHTML(l){
 return `<button class="back" onclick="view.listing=null;render()">${icon("back")}${t().back}</button>
 <h1 style="font-size:23px;margin:0 0 6px">${L(l.name)}</h1><p class="note">${icon("pin")}${L(l.area)}, ${l.dist} · ${pt()[l.type]} ${l.sample?"· "+pt().sample:"· "+pt().myBiz}</p><p class="note">${pt().sampleNote}</p>
 <div class="panel"><h3>${S.lang==="bn"?"মেনু / আইটেম":"Menu / items"}</h3>
 ${l.menu.map((m,i)=>`<div class="item"><span class="grow">${L(m[0])}<br><small class="note">৳${m[1]} ${l.sample?"("+pt().sample+")":""}</small></span><button class="addbtn" onclick="addCart('${l.id}',${i})">+ ${pt().cart}</button></div>`).join("")}</div>
 ${cartHTML()}`}
function addCart(lid,i){const l=allListings().find(x=>x.id===lid);const m=l.menu[i];const key=lid+"|"+i;const ex=S.cart.find(c=>c.key===key);
 if(ex)ex.qty++;else S.cart.push({key,from:L(l.name),name:L(m[0]),price:m[1],qty:1});save();toast(pt().saved);render()}
function cartHTML(){
 if(!S.cart.length)return "";
 const total=S.cart.reduce((a,c)=>a+c.price*c.qty,0);
 return `<div class="panel"><h3>${icon("bazar")}${pt().cart}</h3>
 ${S.cart.map((c,i)=>`<div class="item"><span class="grow"><b>${esc(c.name)}</b><br><small class="note">${esc(c.from)} · ৳${c.price}</small></span><button class="addbtn" onclick="S.cart[${i}].qty=Math.max(0,S.cart[${i}].qty-1);S.cart=S.cart.filter(x=>x.qty>0);save();render()">-</button><b>${c.qty}</b><button class="addbtn" onclick="S.cart[${i}].qty++;save();render()">+</button></div>`).join("")}
 <p style="font-size:18px"><b>${pt().total}: ৳${total}</b></p>
 <label>${pt().name}</label><input type="text" id="pName"><label>${pt().phone}</label><input type="tel" id="pPhone"><label>${pt().address}</label><input type="text" id="pAddr">
 <button class="btn" onclick="placePOrder()">${pt().orderReq}</button></div>`}
function placePOrder(){const name=document.getElementById("pName").value.trim(),phone=document.getElementById("pPhone").value.trim(),addr=document.getElementById("pAddr").value.trim();
 if(!name||!phone||!addr){toast(pt().fill);return}
 const total=S.cart.reduce((a,c)=>a+c.price*c.qty,0);
 S.porders.unshift({id:Date.now(),items:S.cart,total,name,phone,addr,step:0,at:new Date().toLocaleDateString(S.lang==="bn"?"bn-BD":"en-GB")});
 S.cart=[];save();toast(pt().saved);go("tracking")}
function trackingHTML(){
 return `<button class="back" onclick="go('platform')">${icon("back")}${t().back}</button><h1 style="font-size:23px;margin:0 0 12px">${icon("box")}${pt().tracking}</h1>
 ${S.porders.length?S.porders.map((o,oi)=>`<div class="panel"><h3>#${S.porders.length-oi} · ৳${o.total} · ${esc(o.at)}</h3>
 <p class="note">${o.items.map(c=>esc(c.name)+" ×"+c.qty).join(", ")}<br>${esc(o.name)} · ${esc(o.phone)} · ${esc(o.addr)}</p>
 <div class="progress"><i style="width:${(o.step+1)/5*100}%"></i></div>
 ${pt().steps.map((s,i)=>`<div class="item"><span>${i<=o.step?icon("check"):icon("square")}</span><span class="grow" style="${i===o.step?"font-weight:800;color:var(--orange)":""}">${s}</span></div>`).join("")}
 ${o.step<4?`<button class="btn alt" onclick="S.porders[${oi}].step++;save();render()">${pt().advance}</button>`:""}
 <button class="btn alt" onclick="S.porders.splice(${oi},1);save();render()">${pt().cancel} / ${pt().remove}</button></div>`).join(""):`<div class="empty">${pt().empty}</div>`}`}
function addBizHTML(){
 return `<button class="back" onclick="go('platform')">${icon("back")}${t().back}</button><h1 style="font-size:23px;margin:0 0 12px">${icon("plus")}${pt().addBiz}</h1>
 <div class="panel"><label>${pt().bizName}</label><input type="text" id="bName">
 <label>${pt().type}</label><select id="bType"><option value="hotel">${pt().hotel}</option><option value="shop">${pt().shop}</option><option value="catering">${pt().catering}</option><option value="mess">${pt().mess}</option></select>
 <label>${pt().district}</label><select id="bDist">${DISTRICTS.map(d=>`<option>${d}</option>`).join("")}</select>
 <label>${pt().area}</label><input type="text" id="bArea"><label>${pt().phone}</label><input type="tel" id="bPhone">
 <label>${pt().item}</label><input type="text" id="bItem"><label>${pt().price}</label><input type="number" id="bPrice">
 <button class="btn" onclick="saveBiz()">${t().add}</button></div>
 ${S.businesses.length?`<h2 class="sec">${pt().myBiz}</h2>`+S.businesses.map((b,i)=>`<div class="panel"><h3>${L(b.name)}</h3><p class="note">${L(b.area)}, ${b.dist} · ${pt()[b.type]}</p><button class="btn alt" onclick="S.businesses.splice(${i},1);save();render()">${pt().remove}</button></div>`).join(""):""}`}
function saveBiz(){const name=document.getElementById("bName").value.trim(),area=document.getElementById("bArea").value.trim(),item=document.getElementById("bItem").value.trim(),price=parseFloat(document.getElementById("bPrice").value);
 if(!name||!area||!item||!(price>0)){toast(pt().fill);return}
 S.businesses.unshift({id:"my"+Date.now(),type:document.getElementById("bType").value,sample:0,name:[name,name],dist:document.getElementById("bDist").value,area:[area,area],menu:[[[item,item],price]]});
 save();toast(pt().saved);go("directory")}
function messHTML(){
 const members=S.mess.members;const totalMeals=members.reduce((a,m)=>a+(+m.meals||0),0);
 const rate=totalMeals>0?(+S.mess.bazar||0)/totalMeals:0;
 return `<button class="back" onclick="go('platform')">${icon("back")}${t().back}</button><h1 style="font-size:23px;margin:0 0 12px">${icon("mess")}${pt().messMgr}</h1>
 <div class="panel"><label>${pt().bazarCost}</label><input type="number" value="${S.mess.bazar||""}" onchange="S.mess.bazar=parseFloat(this.value)||0;save();render()">
 <p style="font-size:18px"><b>${pt().mealRate}: ৳${rate.toFixed(2)}</b> · ${pt().meals}: ${totalMeals}</p></div>
 <div class="panel"><h3>${pt().member}</h3><div style="display:flex;gap:9px"><input type="text" id="mName" placeholder="${pt().member}" style="margin:0"><button class="addbtn" onclick="addMember()">${t().add}</button></div></div>
 ${members.length?members.map((m,i)=>{const bill=(+m.meals||0)*rate;const due=bill-(+m.deposit||0);
  return `<div class="panel"><h3>${esc(m.name)} <button class="del" style="float:right" onclick="S.mess.members.splice(${i},1);save();render()">${icon("close")}</button></h3>
  <label>${pt().meals}</label><input type="number" value="${m.meals||""}" onchange="S.mess.members[${i}].meals=parseFloat(this.value)||0;save();render()">
  <label>${pt().deposit}</label><input type="number" value="${m.deposit||""}" onchange="S.mess.members[${i}].deposit=parseFloat(this.value)||0;save();render()">
  <p><b>${pt().bill}: ৳${bill.toFixed(2)}</b> · ${pt().due}: <b style="color:${due>0?"var(--red)":"var(--green)"}">৳${due.toFixed(2)}</b></p></div>`}).join(""):`<div class="empty">${pt().empty}</div>`}`}
function addMember(){const v=document.getElementById("mName").value.trim();if(!v)return;S.mess.members.push({name:v,meals:0,deposit:0});save();render()}
const DIETS={
 general:{label:["সাধারণ","General"],avoid:[["অতিরিক্ত তেল-মসলা","Excess oil and spice"]],bad:["ভুনা","bhuna","বিরিয়ানি","biryani"]},
 diabetes:{label:["ডায়াবেটিস","Diabetes"],avoid:[["চিনি, মিষ্টি, পায়েস","Sugar, sweets, payesh"],["সাদা চাল বেশি পরিমাণে","Large portions of white rice"]],bad:["চিনি","sugar","পায়েস","payesh","বিরিয়ানি","biryani"]},
 kidney:{label:["কিডনি","Kidney"],avoid:[["বেশি লবণ","Excess salt"],["কলা, ডাবের পানি (পটাশিয়াম)","Banana, coconut water (potassium)"]],bad:["লবণ","salt"]},
 gastric:{label:["গ্যাস্ট্রিক","Gastric"],avoid:[["ঝাল, ভাজাপোড়া","Chilli, fried food"],["খালি পেটে চা-কফি","Tea/coffee on empty stomach"]],bad:["মরিচ","chilli","ভাজা","fry"]},
 heart:{label:["হৃদরোগ","Heart"],avoid:[["ঘি, মাখন, চর্বি","Ghee, butter, fatty meat"],["বেশি লবণ","Excess salt"]],bad:["ঘি","ghee","গরু","beef","ইলিশ","hilsa"]}};
function dietHTML(){
 const d=DIETS[S.diet.cond]||DIETS.general;
 const rec=R.filter(r=>r.m.includes("patient"));
 const warned=rec.filter(r=>d.bad.some(b=>(r.n[0]+r.n[1]+r.ing.map(i=>i[0]+i[1]).join(" ")).toLowerCase().includes(b.toLowerCase())));
 return `<button class="back" onclick="go('platform')">${icon("back")}${t().back}</button><h1 style="font-size:23px;margin:0 0 12px">${icon("patient")}${pt().diet}</h1>
 <div class="panel"><label>${pt().cond}</label><select onchange="S.diet.cond=this.value;save();render()">${Object.keys(DIETS).map(k=>`<option value="${k}" ${S.diet.cond===k?"selected":""}>${L(DIETS[k].label)}</option>`).join("")}</select>
 <h3>${icon("alert")}${pt().avoid}</h3>${d.avoid.map(a=>`<div class="item"><span>${icon("ban")}</span><span class="grow">${L(a)}</span></div>`).join("")}
 <p class="note">${S.lang==="bn"?"এটি সাধারণ তথ্য, ডাক্তারের পরামর্শের বিকল্প নয়।":"General information only, not a substitute for a doctor's advice."}</p></div>
 ${warned.length?`<div class="panel" style="border-color:var(--red)"><h3>${icon("alert")}${pt().warn}</h3><p class="note">${warned.map(r=>L(r.n)).join(", ")}</p></div>`:""}
 <h2 class="sec">${pt().rec}</h2><div class="grid">${rec.map(card).join("")}</div>`}

// ===== Company pages v1.5 =====
const COMPANY={
bn:{title:"কোম্পানি",sub:"Rannaghor ও ZEXIBO সম্পর্কে সব তথ্য এক জায়গায়।",back:"আরও পেজে ফিরে যাও",mail:"ইমেইল করো",legalMail:"আইনি বিষয়ে ইমেইল",pages:{
about:{t:"আমাদের সম্পর্কে",d:"Rannaghor কেন, কার জন্য",b:`<p>Rannaghor বাংলাদেশের ছাত্র, ব্যাচেলর, রোগী, পরিবার, হোটেল, ছোট দোকান, ক্যাটারিং ও মেসকে এক সিস্টেমে আনার জন্য তৈরি। রেসিপি, উপকরণ, বাজার, মিল প্ল্যান, মেস হিসাব, ডায়েট তথ্য আর খাবার সেবা এক জায়গায় পাওয়া যায়।</p><h3>আমাদের লক্ষ্য</h3><ul><li>কম খরচে সহজ ও পুষ্টিকর খাবার সবার কাছে পৌঁছে দেওয়া।</li><li>ছাত্র ও ব্যাচেলরদের মেস, বাজার আর মিলের হিসাব সহজ করা।</li><li>ছোট দোকান, হোটেল ও ক্যাটারিং সেবাকে ডিজিটালভাবে মানুষের সঙ্গে যুক্ত করা।</li><li>রোগীদের জন্য সাধারণ ডায়েট তথ্য সহজ ভাষায় দেওয়া।</li></ul><h3>সততা</h3><p>নমুনা তালিকা ও নমুনা দাম পরিষ্কারভাবে নমুনা লেখা থাকে। আমরা ভুয়া ব্যবহারকারী সংখ্যা, ভুয়া রিভিউ বা ভুয়া ব্যবসা আসল বলে দেখাই না।</p><p>Rannaghor ZEXIBO-এর সেবাগুলোর একটি।</p>`},
contact:{t:"যোগাযোগ",d:"সাহায্য ও সাধারণ প্রশ্ন",b:`<p>সাধারণ প্রশ্ন, সাহায্য, ব্যবসা যোগ করা বা সমস্যা জানাতে ইমেইল করো।</p><a class="mailbox" href="mailto:hello@zexibo.com">hello@zexibo.com</a><p>আইনি বিষয়, গোপনীয়তা বা অধিকার সংক্রান্ত প্রশ্নে:</p><a class="mailbox" href="mailto:legal@zexibo.com">legal@zexibo.com</a><p>ইমেইলে তোমার নাম, জেলা আর সমস্যাটা পরিষ্কার করে লিখো। অর্ডার সংক্রান্ত হলে অর্ডারের তথ্যও দাও।</p>`},
help:{t:"সাহায্য ও সাধারণ প্রশ্ন",d:"অর্ডার, মেস, বাজার ও অ্যাপ",b:`<h3>অ্যাপ কি ইন্টারনেট ছাড়া চলে?</h3><p>হ্যাঁ। রেসিপি, বাজার, মিল প্ল্যান, মেস হিসাব, ডায়েট আর সেভ করা তথ্য ফোনেই চলে।</p><h3>অর্ডার দিলেই কি নিশ্চিত?</h3><p>না। অ্যাপে অর্ডার অনুরোধ সেভ হয়। হোটেল, দোকান বা ক্যাটারিং সেবাদাতা নিশ্চিত করলেই অর্ডার চূড়ান্ত হবে।</p><h3>নমুনা তালিকা মানে কী?</h3><p>নমুনা লেখা হোটেল, দোকান, ক্যাটারিং ও মেস উদাহরণ মাত্র। এগুলো আসল ব্যবসা নয়, দামও আনুমানিক উদাহরণ।</p><h3>নিজের ব্যবসা কীভাবে যোগ করবো?</h3><p>বাংলাদেশ প্ল্যাটফর্ম থেকে আমার ব্যবসা যোগ করো বেছে নাও, অথবা পার্টনার পেজ দেখো।</p><h3>মেসের মিল রেট কীভাবে হিসাব হয়?</h3><p>মোট বাজার খরচকে মোট মিল সংখ্যা দিয়ে ভাগ করে মিল রেট বের হয়। প্রত্যেকের বিল ও জমা থেকে বাকি বা ফেরত দেখায়।</p><h3>ডায়েট তথ্য কি চিকিৎসা পরামর্শ?</h3><p>না। এটি সাধারণ তথ্য। রোগের খাবার নিয়ে ডাক্তারের পরামর্শই চূড়ান্ত।</p><h3>আরও সাহায্য দরকার?</h3><p>hello@zexibo.com এ ইমেইল করো।</p>`},
privacy:{t:"গোপনীয়তা নীতি",d:"তোমার তথ্য কোথায় থাকে",b:`<h3>ফোনেই থাকে</h3><p>এই অ্যাপের বাজার লিস্ট, মিল প্ল্যান, পছন্দ, রান্নার ইতিহাস, মেস হিসাব, যোগ করা ব্যবসা ও অর্ডার অনুরোধ তোমার ফোনের অ্যাপ স্টোরেজে থাকে। অ্যাপটি ইন্টারনেট ছাড়া চলার জন্য তৈরি এবং কোনো অ্যাকাউন্ট লাগে না।</p><h3>তুমি যা দাও</h3><p>অর্ডার বা ব্যবসা যোগ করার সময় নাম, মোবাইল, ঠিকানা ইত্যাদি দিলে তা ফোনে সেভ হয়, যাতে তুমি পরে দেখতে পারো। অন্যের তথ্য দেওয়ার আগে তার অনুমতি নাও।</p><h3>ইমেইল</h3><p>তুমি hello@zexibo.com বা legal@zexibo.com এ ইমেইল করলে সেই ইমেইলের তথ্য উত্তর দেওয়া ও সমস্যা সমাধানের জন্য ব্যবহার হবে।</p><h3>তথ্য মুছা</h3><p>অ্যাপের ভেতরের তালিকা থেকে আইটেম মুছতে পারো। ফোনের Settings থেকে অ্যাপের storage clear করলে সেভ করা তথ্য মুছে যাবে।</p><h3>শিশু ও সংবেদনশীল তথ্য</h3><p>পাসওয়ার্ড, ব্যাংক তথ্য, জাতীয় পরিচয়পত্রের নম্বর বা গোপন কোড অ্যাপে বা ইমেইলে পাঠিও না।</p>`},
terms:{t:"শর্তাবলি",d:"ব্যবহারের নিয়ম",b:`<h3>সেবা</h3><p>Rannaghor রেসিপি, উপকরণ, বাজার, মিল প্ল্যান, মেস হিসাব, ডায়েট তথ্য এবং হোটেল, ছোট দোকান, ক্যাটারিং ও মেসের সঙ্গে যোগাযোগের একটি প্ল্যাটফর্ম।</p><h3>নমুনা তথ্য</h3><p>নমুনা লেখা তালিকা ও দাম উদাহরণ। আসল সেবা, দাম, সময় ও প্রাপ্যতা সেবাদাতার সঙ্গে নিশ্চিত করতে হবে।</p><h3>অর্ডার</h3><p>অ্যাপের অর্ডার একটি অনুরোধ। সেবাদাতা গ্রহণ ও নিশ্চিত না করা পর্যন্ত অর্ডার চূড়ান্ত নয়। খাবারের মান, ডেলিভারি ও দামের দায়িত্ব সংশ্লিষ্ট সেবাদাতার।</p><h3>তোমার দায়িত্ব</h3><ul><li>সঠিক নাম, মোবাইল ও ঠিকানা দাও।</li><li>ভুয়া ব্যবসা, ভুয়া দাম বা অন্যের তথ্য অনুমতি ছাড়া দিও না।</li><li>অন্যের ক্ষতি, প্রতারণা বা আইন ভঙ্গের কাজে অ্যাপ ব্যবহার করো না।</li></ul><h3>স্বাস্থ্য তথ্য</h3><p>ডায়েট অংশ সাধারণ তথ্য, চিকিৎসা পরামর্শ নয়। অ্যালার্জি বা রোগ থাকলে ডাক্তারের পরামর্শ নাও।</p><h3>পরিবর্তন</h3><p>সেবা ও শর্ত সময়ে সময়ে বদলাতে পারে। গুরুত্বপূর্ণ বদল অ্যাপ বা ওয়েবসাইটে জানানো হবে।</p>`},
refund:{t:"ফেরত ও বাতিল",d:"অর্ডার বাতিল ও টাকা ফেরত",b:`<h3>বর্তমান অবস্থা</h3><p>এই অ্যাপ এখন সরাসরি পেমেন্ট নেয় না। তাই অ্যাপ থেকে টাকা ফেরত দেওয়ার বিষয় নেই।</p><h3>অর্ডার বাতিল</h3><p>অর্ডার ট্র্যাকিং থেকে অনুরোধ মুছে বাতিল করতে পারো। সেবাদাতা ইতিমধ্যে নিশ্চিত করে থাকলে তাকে সরাসরি জানাও, যাতে খাবার নষ্ট না হয়।</p><h3>সেবাদাতার সঙ্গে লেনদেন</h3><p>হোটেল, দোকান বা ক্যাটারিং সেবাদাতাকে সরাসরি টাকা দিলে ফেরত ও বাতিলের শর্ত তার সঙ্গে আগেই পরিষ্কার করে নাও। রসিদ বা প্রমাণ রেখে দাও।</p><h3>সমস্যা হলে</h3><p>অর্ডারের তথ্যসহ hello@zexibo.com এ ইমেইল করো। আমরা বিষয়টি দেখতে সাহায্য করবো, তবে সেবাদাতার নেওয়া টাকার ফেরত তার সিদ্ধান্ত ও প্রযোজ্য আইনের উপর নির্ভর করবে।</p><p>ভবিষ্যতে অ্যাপে পেমেন্ট চালু হলে পেমেন্টের আগেই ফেরতের নিয়ম পরিষ্কার দেখানো হবে।</p>`},
partner:{t:"পার্টনার হিসেবে যোগ দাও",d:"হোটেল, দোকান, ক্যাটারিং, মেস",b:`<p>তোমার হোটেল, ছোট দোকান, ক্যাটারিং সেবা বা মেস Rannaghor-এ যোগ করে ছাত্র, ব্যাচেলর, রোগী ও পরিবারের কাছে পৌঁছাও।</p><h3>কারা যোগ দিতে পারবে</h3><ul><li>হোটেল ও খাবারের দোকান</li><li>মুদি ও উপকরণের ছোট দোকান</li><li>ক্যাটারিং সেবাদাতা</li><li>ছাত্র, ছাত্রী ও ব্যাচেলর মেস</li></ul><h3>কী লাগবে</h3><p>ব্যবসার নাম, জেলা, এলাকা, মোবাইল, মেনু বা আইটেম এবং সঠিক দাম। ভুয়া তথ্য দিও না।</p><button class="btn" onclick="go('addbiz')">আমার ব্যবসা যোগ করো</button><p>বড় পরিসরে যোগ দিতে বা প্রশ্ন থাকলে ইমেইল করো:</p><a class="mailbox" href="mailto:hello@zexibo.com">hello@zexibo.com</a>`},
careers:{t:"ক্যারিয়ার",d:"Rannaghor-এর সঙ্গে কাজ",b:`<p>Rannaghor বাংলাদেশের খাবার, মেস ও ছোট ব্যবসাকে এক সিস্টেমে আনতে কাজ করছে।</p><p>এই মুহূর্তে নির্দিষ্ট কোনো খালি পদের ঘোষণা এখানে দেওয়া হচ্ছে না। তুমি যদি রান্না, কনটেন্ট, ডিজাইন, প্রযুক্তি, অপারেশন বা কমিউনিটি কাজে আগ্রহী হও, নিজের পরিচয় ও কাজের নমুনাসহ ইমেইল পাঠাতে পারো। উপযুক্ত সুযোগ এলে যোগাযোগ করা হবে।</p><a class="mailbox" href="mailto:hello@zexibo.com">hello@zexibo.com</a><p>ইমেইলের বিষয়ে লিখো: Careers, Rannaghor।</p>`},
press:{t:"প্রেস ও মিডিয়া",d:"সংবাদ ও পরিচিতি",b:`<p>Rannaghor বাংলাদেশের ছাত্র, ব্যাচেলর, রোগী, পরিবার, হোটেল, ছোট দোকান, ক্যাটারিং ও মেসকে এক সিস্টেমে আনার প্ল্যাটফর্ম। রেসিপি, উপকরণ, বাজার, মিল প্ল্যান, মেস হিসাব ও ডায়েট তথ্য এক জায়গায় পাওয়া যায়।</p><p>সংবাদ, সাক্ষাৎকার, লোগো ব্যবহার বা পরিচিতির জন্য ইমেইল করো। লোগো বা নাম ব্যবহারের আগে অনুমতি নাও, যাতে ভুল পরিচিতি না ছড়ায়।</p><a class="mailbox" href="mailto:hello@zexibo.com">hello@zexibo.com</a>`},
trust:{t:"বিশ্বাস ও নিরাপত্তা",d:"নিরাপদ ব্যবহারের নিয়ম",b:`<h3>নমুনা পরিষ্কারভাবে লেখা</h3><p>নমুনা ব্যবসা ও নমুনা দাম আসল বলে দেখানো হয় না। আসল সেবা নেওয়ার আগে নাম, এলাকা, দাম ও সময় যাচাই করো।</p><h3>খাবারের নিরাপত্তা</h3><ul><li>খাবার তাজা ও পরিষ্কার কিনা দেখে নাও।</li><li>অ্যালার্জি থাকলে উপকরণ আগেই জিজ্ঞেস করো।</li><li>রোগীর খাবারে ডাক্তারের নির্দেশ মানো।</li></ul><h3>টাকা ও প্রতারণা</h3><p>অচেনা কাউকে আগাম টাকা পাঠানোর আগে সেবাদাতা যাচাই করো। পাসওয়ার্ড, গোপন কোড বা ব্যাংক তথ্য কাউকে দিও না। Rannaghor কখনো গোপন কোড চাইবে না।</p><h3>সমস্যা জানাও</h3><p>ভুয়া ব্যবসা, ভুল তথ্য বা খারাপ অভিজ্ঞতা দেখলে তথ্যসহ ইমেইল করো:</p><a class="mailbox" href="mailto:hello@zexibo.com">hello@zexibo.com</a><p>আইনি বিষয়ে: legal@zexibo.com</p>`}
}},
en:{title:"Company",sub:"Everything about Rannaghor and ZEXIBO in one place.",back:"Back to More",mail:"Email us",legalMail:"Legal email",pages:{
about:{t:"About us",d:"Why Rannaghor, who it is for",b:`<p>Rannaghor brings students, bachelors, patients, families, hotels, small shops, catering and mess groups in Bangladesh into one system. Recipes, ingredients, bazar, meal plans, mess accounts, diet information and food services live in one place.</p><h3>Our goal</h3><ul><li>Make easy, nutritious, low-cost food reachable for everyone.</li><li>Simplify mess, bazar and meal accounts for students and bachelors.</li><li>Connect small shops, hotels and catering services with people digitally.</li><li>Give patients general diet information in simple language.</li></ul><h3>Honesty</h3><p>Sample listings and sample prices are clearly labelled as samples. We do not present fake user counts, fake reviews or fake businesses as real.</p><p>Rannaghor is one of the services of ZEXIBO.</p>`},
contact:{t:"Contact",d:"Help and general questions",b:`<p>For general questions, help, adding a business or reporting a problem, email us.</p><a class="mailbox" href="mailto:hello@zexibo.com">hello@zexibo.com</a><p>For legal, privacy or rights questions:</p><a class="mailbox" href="mailto:legal@zexibo.com">legal@zexibo.com</a><p>Write your name, district and the problem clearly. For an order issue, include the order details.</p>`},
help:{t:"Help and FAQ",d:"Orders, mess, bazar and the app",b:`<h3>Does the app work offline?</h3><p>Yes. Recipes, bazar, meal plan, mess accounts, diet and saved data work on your phone.</p><h3>Is an order confirmed when I place it?</h3><p>No. The app saves an order request. It becomes final only when the hotel, shop or catering provider confirms.</p><h3>What does sample listing mean?</h3><p>Hotels, shops, catering and mess entries marked sample are examples only. They are not real businesses and prices are estimates.</p><h3>How do I add my business?</h3><p>Choose Add my business from the Bangladesh Platform, or see the Partner page.</p><h3>How is the mess meal rate calculated?</h3><p>Total bazar cost divided by total meals. Each member bill and due or refund is shown from meals and deposit.</p><h3>Is diet information medical advice?</h3><p>No. It is general information. A doctor's advice is final for illness diets.</p><h3>Need more help?</h3><p>Email hello@zexibo.com.</p>`},
privacy:{t:"Privacy Policy",d:"Where your data stays",b:`<h3>On your phone</h3><p>Your bazar list, meal plan, favourites, cooking history, mess accounts, added businesses and order requests stay in this app's storage on your phone. The app is built to work offline and needs no account.</p><h3>What you enter</h3><p>Name, mobile, address and similar details you enter for an order or business are saved on the phone so you can see them later. Get permission before entering someone else's details.</p><h3>Email</h3><p>If you email hello@zexibo.com or legal@zexibo.com, that email information is used to reply and solve the issue.</p><h3>Deleting data</h3><p>You can remove items inside the app. Clearing the app storage in phone Settings deletes saved app data.</p><h3>Sensitive information</h3><p>Never send passwords, bank details, national ID numbers or secret codes in the app or by email.</p>`},
terms:{t:"Terms of Service",d:"Rules of use",b:`<h3>Service</h3><p>Rannaghor is a platform for recipes, ingredients, bazar, meal plans, mess accounts, diet information and connecting with hotels, small shops, catering and mess services.</p><h3>Sample information</h3><p>Listings and prices marked sample are examples. Confirm the real service, price, time and availability with the provider.</p><h3>Orders</h3><p>An app order is a request. It is not final until the provider accepts and confirms. Food quality, delivery and price are the provider's responsibility.</p><h3>Your responsibility</h3><ul><li>Give correct name, mobile and address.</li><li>Do not add fake businesses, fake prices or other people's details without permission.</li><li>Do not use the app for harm, fraud or breaking the law.</li></ul><h3>Health information</h3><p>The diet section is general information, not medical advice. For allergy or illness, follow a doctor.</p><h3>Changes</h3><p>The service and terms may change over time. Important changes will be announced in the app or website.</p>`},
refund:{t:"Refund and Cancellation",d:"Cancelling orders and refunds",b:`<h3>Current state</h3><p>This app does not take payment directly at present, so there is no app payment to refund.</p><h3>Cancelling an order</h3><p>You can delete a request from Order Tracking. If a provider has already confirmed, tell them directly so food is not wasted.</p><h3>Paying a provider directly</h3><p>If you pay a hotel, shop or catering provider directly, agree refund and cancellation terms with them first and keep a receipt or proof.</p><h3>If there is a problem</h3><p>Email hello@zexibo.com with the order details. We will help look into it, but a refund of money taken by a provider depends on that provider and applicable law.</p><p>If app payments start in future, refund rules will be shown clearly before payment.</p>`},
partner:{t:"Join as a Partner",d:"Hotel, shop, catering, mess",b:`<p>Add your hotel, small shop, catering service or mess to Rannaghor and reach students, bachelors, patients and families.</p><h3>Who can join</h3><ul><li>Hotels and food shops</li><li>Small grocery and ingredient shops</li><li>Catering providers</li><li>Student and bachelor mess groups</li></ul><h3>What you need</h3><p>Business name, district, area, mobile, menu or items and correct prices. Do not give fake information.</p><button class="btn" onclick="go('addbiz')">Add my business</button><p>For larger onboarding or questions, email:</p><a class="mailbox" href="mailto:hello@zexibo.com">hello@zexibo.com</a>`},
careers:{t:"Careers",d:"Work with Rannaghor",b:`<p>Rannaghor is working to bring food, mess and small businesses in Bangladesh into one system.</p><p>No specific open position is announced here at this time. If you are interested in cooking, content, design, technology, operations or community work, you may email your introduction and work samples. We will contact you if a suitable opportunity opens.</p><a class="mailbox" href="mailto:hello@zexibo.com">hello@zexibo.com</a><p>Use the subject: Careers, Rannaghor.</p>`},
press:{t:"Press and Media",d:"News and identity",b:`<p>Rannaghor is a platform bringing students, bachelors, patients, families, hotels, small shops, catering and mess groups in Bangladesh into one system, with recipes, ingredients, bazar, meal plans, mess accounts and diet information in one place.</p><p>For news, interviews, logo use or identity questions, email us. Ask before using the logo or name so identity is not misrepresented.</p><a class="mailbox" href="mailto:hello@zexibo.com">hello@zexibo.com</a>`},
trust:{t:"Trust and Safety",d:"Rules for safe use",b:`<h3>Samples are labelled</h3><p>Sample businesses and sample prices are not shown as real. Before taking a real service, verify name, area, price and time.</p><h3>Food safety</h3><ul><li>Check food is fresh and clean.</li><li>If you have an allergy, ask about ingredients first.</li><li>For patient food, follow the doctor's instruction.</li></ul><h3>Money and fraud</h3><p>Verify a provider before sending advance money to someone unknown. Never give passwords, secret codes or bank details. Rannaghor will never ask for a secret code.</p><h3>Report a problem</h3><p>If you see a fake business, wrong information or a bad experience, email the details:</p><a class="mailbox" href="mailto:hello@zexibo.com">hello@zexibo.com</a><p>Legal matters: legal@zexibo.com</p>`}
}}};
function co(){return COMPANY[S.lang]}
function openCompany(k){if(PAGE_FILES[k]){location.href=PAGE_FILES[k];return}location.href="company.html#"+k}
function companySectionHTML(){const c=co();const CI={about:"info",contact:"mail",help:"help",privacy:"lock",terms:"file",refund:"refund",partner:"partner",careers:"briefcase",press:"press",trust:"shield"};return `<h2 class="sec">${icon("company")}${c.title}</h2><p class="note">${c.sub}</p><div class="companygrid">${Object.keys(c.pages).map(k=>`<button onclick="openCompany('${k}')">${icon(CI[k]||"company")}${c.pages[k].t}<span>${c.pages[k].d}</span></button>`).join("")}</div>`}
function companyHTML(){const c=co();const k=view.company&&c.pages[view.company]?view.company:"about";const pg=c.pages[k];
 return `<button class="back" onclick="location.href='company.html'">${icon("back")}${c.back}</button><h1 style="font-size:24px;margin:0 0 6px">${pg.t}</h1><p class="note">${pg.d}</p><div class="panel legal">${pg.b}</div>${companySectionHTML()}`}
function footerHTML(){const c=co();const bn=S.lang==="bn";const col=(h,items)=>`<div class="fcol"><h4>${h}</h4>${items}</div>`;const svc=[["home",t().recipes],["directory",bn?"হোটেল, দোকান, ক্যাটারিং, মেস":"Hotels, shops, catering, mess"],["mess",pt().messMgr],["catering",t().catering],["bazar",t().bazar],["plan",t().plan]].map(x=>`<button onclick="go('${x[0]}')">${x[1]}</button>`).join("");const comp=["about","partner","careers","press"].map(k=>`<button onclick="openCompany('${k}')">${c.pages[k].t}</button>`).join("");const sup=["contact","help","trust"].map(k=>`<button onclick="openCompany('${k}')">${c.pages[k].t}</button>`).join("");const leg=["privacy","terms","refund"].map(k=>`<button onclick="openCompany('${k}')">${c.pages[k].t}</button>`).join("");return `<footer><div class="fgrid"><div class="fcol"><b style="font-size:24px;color:#F08630">Rannaghor</b><p class="fcopy">${bn?"ছাত্র, ব্যাচেলর, রোগী, পরিবার, হোটেল, ছোট দোকান, ক্যাটারিং ও মেস, সবাই এক সিস্টেমে।":"Students, bachelors, patients, families, hotels, small shops, catering and mess, everyone in one system."}<br>hello@zexibo.com<br>legal@zexibo.com</p></div>${col(bn?"সেবা":"Services",svc)}${col(c.title,comp)}${col(bn?"সাপোর্ট":"Support",sup)}${col(bn?"আইনি":"Legal",leg)}</div><p class="fcopy fbottom">© 2026 Rannaghor · ZEXIBO. ${bn?"সর্বস্বত্ব সংরক্ষিত।":"All rights reserved."} ${t().version}</p></footer>`}

// ===== Rannaghor Pro Heavy Upgrade (local only) =====
S.pro=S.pro||{};const P=S.pro;
P.messGrid=P.messGrid||{};P.messItems=P.messItems||[];P.notice=P.notice||"";P.ownRecipes=P.ownRecipes||[];P.pantryExp=P.pantryExp||[];
P.bizProfile=P.bizProfile||{};P.soldOut=P.soldOut||[];P.bookings=P.bookings||[];P.fulfil=P.fulfil||"takeaway";
P.payments=P.payments||[];P.stock=P.stock||[];P.khata=P.khata||[];P.tables=P.tables||[];P.kitchen=P.kitchen||[];
P.catering=P.catering||{guests:50,perPlate:350,advance:0,equip:{}};P.health=P.health||{logs:[]};P.sales=P.sales||[];
function bn(){return S.lang==="bn"} function tx(a,b){return bn()?a:b}
function val(id){const e=document.getElementById(id);return e?e.value.trim():""}
function num(id){return parseFloat(val(id))||0}
function printHTML(title,body){const w=window.open("","_blank");if(!w){toast(tx("প্রিন্ট উইন্ডো খোলা যায়নি","Print window blocked"));return}w.document.write(`<html><head><title>${esc(title)}</title><style>body{font-family:'Noto Sans Bengali',sans-serif;padding:28px;color:#1a1a1a}h1{color:#F08630}table{border-collapse:collapse;width:100%}td,th{border:1px solid #999;padding:8px}</style></head><body><h1>Rannaghor</h1><h2>${esc(title)}</h2>${body}<p>hello@zexibo.com</p></body></html>`);w.document.close();w.focus();w.print()}
function messProHTML(){
 const members=S.mess.members||[];const days=Array.from({length:31},(_,i)=>i+1);
 const totalGrid=members.reduce((a,m)=>a+days.reduce((x,d)=>x+(+(P.messGrid[m.name]||{})[d]||0),0),0);
 const itemTotal=P.messItems.reduce((a,i)=>a+(+i.cost||0),0);
 return `<h2 class="sec">${icon("mess")}Mess Pro</h2>
 <div class="kpi"><div><b>${totalGrid}</b>${tx("গ্রিড মিল","Grid meals")}</div><div><b>৳${itemTotal}</b>${tx("আইটেম বাজার","Item bazar")}</div><div><b>${members.length}</b>${tx("সদস্য","Members")}</div></div>
 <div class="procard"><h3>${tx("৩১ দিনের মিল গ্রিড, চাপ দিলে পূর্ণ, অর্ধেক, বন্ধ","31-day meal grid, tap for full, half, off")}</h3>
 ${members.length?`<div class="tablewrap"><table><tr><th>${tx("সদস্য","Member")}</th>${days.map(d=>`<th>${d}</th>`).join("")}<th>${tx("মোট","Total")}</th></tr>
 ${members.map(m=>{const g=P.messGrid[m.name]||{};const tot=days.reduce((a,d)=>a+(+g[d]||0),0);return `<tr><td><b>${esc(m.name)}</b></td>${days.map(d=>{const v=+g[d]||0;return `<td><button class="mealcell ${v===1?"on":v===0.5?"half":""}" onclick="cycleMeal('${esc(m.name).replace(/'/g,"\\'")}',${d})">${v===1?"1":v===0.5?"½":"0"}</button></td>`}).join("")}<td><b>${tot}</b></td></tr>`}).join("")}</table></div>`:`<p class="note">${tx("আগে মেস পেজে সদস্য যোগ করো।","Add members on Mess page first.")}</p>`}
 <h3>${tx("বাজার রোটেশন","Bazar rotation")}</h3><p>${members.length?days.slice(0,7).map(d=>`${tx("দিন","Day")} ${d}: <b>${esc(members[(d-1)%members.length].name)}</b>`).join(" · "):tx("সদস্য নেই","No members")}</p></div>
 <div class="progrid" style="margin-top:14px"><div class="procard"><h3>${tx("আইটেম বাজার","Item bazar")}</h3>
 <label>${tx("আইটেম","Item")}</label><input id="miName" autocomplete="off"><label>${tx("খরচ টাকা","Cost BDT")}</label><input id="miCost" type="number"><label>${tx("কে কিনলো","Bought by")}</label><input id="miBy" autocomplete="off">
 <button class="btn" onclick="addMessItem()">${t().add}</button><ul class="prolist">${P.messItems.map((i,x)=>`<li>${esc(i.name)} · ৳${i.cost} · ${esc(i.by)} <button class="del" onclick="P.messItems.splice(${x},1);save();render()">${icon("close")}</button></li>`).join("")}</ul></div>
 <div class="procard"><h3>${tx("নোটিশ ও রিপোর্ট","Notice and report")}</h3><label>${tx("মেস নোটিশ","Mess notice")}</label><textarea id="messNotice" rows="4">${esc(P.notice)}</textarea>
 <button class="btn" onclick="P.notice=val('messNotice');save();toast(pt().saved);render()">${tx("সেভ","Save")}</button>
 <button class="btn alt" onclick="printMessReport()">${tx("মাসিক রিপোর্ট প্রিন্ট","Print monthly report")}</button>
 ${P.notice?`<p class="note">${esc(P.notice)}</p>`:""}</div></div>`}
function cycleMeal(name,d){P.messGrid[name]=P.messGrid[name]||{};const v=+P.messGrid[name][d]||0;P.messGrid[name][d]=v===0?1:v===1?0.5:0;save();render()}
function addMessItem(){if(!val("miName"))return toast(pt().fill);P.messItems.push({name:val("miName"),cost:num("miCost"),by:val("miBy")});save();render()}
function printMessReport(){printHTML(tx("মেস মাসিক রিপোর্ট","Mess monthly report"),`<p>${esc(P.notice)}</p><table><tr><th>${tx("আইটেম","Item")}</th><th>৳</th><th>${tx("কে","By")}</th></tr>${P.messItems.map(i=>`<tr><td>${esc(i.name)}</td><td>${i.cost}</td><td>${esc(i.by)}</td></tr>`).join("")}</table>`)}
function recipeProHTML(){
 const soon=P.pantryExp.filter(x=>x.date&&new Date(x.date)<new Date(Date.now()+3*864e5));
 return `<h2 class="sec">${icon("recipe")}Recipe Pro</h2><div class="progrid">
 <div class="procard"><h3>${tx("নিজের রেসিপি যোগ করো","Add own recipe")}</h3><label>${tx("নাম","Name")}</label><input id="orName" autocomplete="off">
 <label>${tx("উপকরণ, কমা দিয়ে","Ingredients, comma separated")}</label><textarea id="orIng" rows="3"></textarea>
 <label>${tx("ধাপ","Steps")}</label><textarea id="orSteps" rows="3"></textarea>
 <button class="btn" onclick="addOwnRecipe()">${t().add}</button>
 <ul class="prolist">${P.ownRecipes.map((r,i)=>`<li><b>${esc(r.name)}</b><br>${esc(r.ing)}<br>${esc(r.steps)} <button class="del" onclick="P.ownRecipes.splice(${i},1);save();render()">${icon("close")}</button></li>`).join("")}</ul></div>
 <div class="procard"><h3>${tx("প্যান্ট্রি মেয়াদ","Pantry expiry")}</h3><label>${tx("জিনিস","Item")}</label><input id="peName" autocomplete="off">
 <label>${tx("মেয়াদ শেষের তারিখ","Expiry date")}</label><input id="peDate" type="date">
 <button class="btn" onclick="addPantryExp()">${t().add}</button>
 ${soon.length?`<p class="note">${icon("alert")}${tx("মেয়াদ কাছে বা শেষ","Expiring soon or expired")}: ${soon.map(x=>esc(x.name)).join(", ")}</p>`:""}
 <ul class="prolist">${P.pantryExp.map((x,i)=>`<li>${esc(x.name)} · ${esc(x.date)} <button class="del" onclick="P.pantryExp.splice(${i},1);save();render()">${icon("close")}</button></li>`).join("")}</ul></div>
 <div class="procard"><h3>${tx("না থাকা উপকরণ বাজারে","Missing ingredients to bazar")}</h3>
 <label>${tx("রেসিপি বাছো","Choose recipe")}</label><select id="missRecipe">${R.map(r=>`<option value="${r.id}">${L(r.n)}</option>`).join("")}</select>
 <button class="btn" onclick="addMissing()">${tx("না থাকাগুলো বাজারে দাও","Add missing to bazar")}</button>
 <h3>${tx("বদলি উপকরণ","Substitutions")}</h3><ul class="prolist">
 <li>${tx("ঘি না থাকলে সরিষার তেল বা মাখন","No ghee: mustard oil or butter")}</li>
 <li>${tx("টক দই না থাকলে লেবুর রস","No curd: lemon juice")}</li>
 <li>${tx("নারকেল দুধ না থাকলে দুধ ও চিনি অল্প","No coconut milk: milk with a little sugar")}</li>
 <li>${tx("মুরগি না থাকলে ডিম বা সয়াবিন","No chicken: egg or soybean")}</li></ul></div></div>`}
function addOwnRecipe(){if(!val("orName"))return toast(pt().fill);P.ownRecipes.unshift({name:val("orName"),ing:val("orIng"),steps:val("orSteps")});save();render()}
function addPantryExp(){if(!val("peName"))return toast(pt().fill);P.pantryExp.push({name:val("peName"),date:val("peDate")});save();render()}
function addMissing(){const r=R.find(x=>x.id==val("missRecipe"));const have=(S.pantry||[]).join(" ").toLowerCase();let n=0;r.ing.forEach(i=>{if(!have.includes(i[1].toLowerCase())){S.bazar.push({name:bn()?i[0]:i[1],qty:i[2]+" "+i[3],done:false,from:L(r.n)});n++}});save();toast(n+" "+tx("টি বাজারে যোগ হয়েছে","added to bazar"))}
function directoryProHTML(){
 const link=location.href.split("#")[0]+"#/directory";const menuText=(S.businesses[0]?L(S.businesses[0].name):"Rannaghor")+" menu: "+link;
 return `<h2 class="sec">${icon("directory")}Directory Pro</h2><div class="progrid">
 <div class="procard"><h3>${tx("ব্যবসার প্রোফাইল","Business profile")}</h3>
 <label>${tx("নাম","Name")}</label><input id="bpName" value="${esc(P.bizProfile.name||"")}" autocomplete="off">
 <label>${tx("খোলার সময়","Opening hours")}</label><input id="bpHours" value="${esc(P.bizProfile.hours||"")}" placeholder="10 AM - 10 PM" autocomplete="off">
 <label>${tx("ডেলিভারি এলাকা","Delivery area")}</label><input id="bpArea" value="${esc(P.bizProfile.area||"")}" autocomplete="off">
 <label>${tx("সর্বনিম্ন অর্ডার টাকা","Minimum order BDT")}</label><input id="bpMin" type="number" value="${esc(P.bizProfile.min||"")}">
 <button class="btn" onclick="saveBizProfile()">${tx("সেভ","Save")}</button>
 <h3>${tx("QR মেনু লিংক","QR menu link")}</h3><p class="note">${esc(menuText)}</p>
 <button class="btn alt" onclick="navigator.clipboard&&navigator.clipboard.writeText('${link}');toast(pt().saved)">${tx("মেনু লিংক কপি","Copy menu link")}</button>
 <p class="note">${tx("এই লিংক দিয়ে নিজের QR বানিয়ে টেবিলে রাখা যাবে।","Make your own QR from this link for tables.")}</p></div>
 <div class="procard"><h3>${tx("Sold out ও টেবিল বুকিং","Sold out and table booking")}</h3>
 <label>${tx("আইটেম","Item")}</label><input id="soName" autocomplete="off"><button class="btn alt" onclick="toggleSoldOut()">${tx("Sold out বদলাও","Toggle sold out")}</button>
 <ul class="prolist">${P.soldOut.map(x=>`<li>${esc(x)} · Sold out</li>`).join("")}</ul>
 <label>${tx("নাম","Name")}</label><input id="bkName" autocomplete="off"><label>${tx("তারিখ ও সময়","Date and time")}</label><input id="bkWhen" type="datetime-local">
 <label>${tx("কত জন","Guests")}</label><input id="bkGuests" type="number">
 <label>${tx("নেওয়ার ধরন","Fulfilment")}</label><select id="bkType"><option value="takeaway">${tx("টেকঅ্যাওয়ে","Takeaway")}</option><option value="delivery">${tx("ডেলিভারি","Delivery")}</option><option value="dinein">${tx("বসে খাওয়া","Dine in")}</option></select>
 <button class="btn" onclick="addBooking()">${tx("বুকিং অনুরোধ সেভ","Save booking request")}</button>
 <ul class="prolist">${P.bookings.map((b,i)=>`<li>${esc(b.name)} · ${esc(b.when)} · ${b.guests} · ${esc(b.type)} <button class="del" onclick="P.bookings.splice(${i},1);save();render()">${icon("close")}</button></li>`).join("")}</ul></div></div>`}
function saveBizProfile(){P.bizProfile={name:val("bpName"),hours:val("bpHours"),area:val("bpArea"),min:val("bpMin")};save();toast(pt().saved);render()}
function toggleSoldOut(){const n=val("soName");if(!n)return;P.soldOut=P.soldOut.includes(n)?P.soldOut.filter(x=>x!==n):[...P.soldOut,n];save();render()}
function addBooking(){if(!val("bkName"))return toast(pt().fill);P.bookings.unshift({name:val("bkName"),when:val("bkWhen"),guests:val("bkGuests"),type:val("bkType")});save();render()}
function orderProHTML(){
 return `<h2 class="sec">${icon("box")}Order Pro</h2><div class="progrid">
 <div class="procard"><h3>${tx("সময় বাছো ও আবার অর্ডার","Schedule and reorder")}</h3>
 <label>${tx("তারিখ","Date")}</label><input id="slotDate" type="date"><label>${tx("সময় স্লট","Time slot")}</label>
 <select id="slotTime"><option>12:00-13:00</option><option>13:00-14:00</option><option>19:00-20:00</option><option>20:00-21:00</option></select>
 <label>${tx("নেওয়ার ধরন","Fulfilment")}</label><select id="slotType"><option value="takeaway">${tx("টেকঅ্যাওয়ে","Takeaway")}</option><option value="delivery">${tx("ডেলিভারি","Delivery")}</option></select>
 <button class="btn" onclick="saveSlot()">${tx("স্লট সেভ","Save slot")}</button>
 ${P.slot?`<p class="note">${esc(P.slot.date)} · ${esc(P.slot.time)} · ${esc(P.slot.type)}</p>`:""}
 <h3>${tx("আবার অর্ডার","Reorder")}</h3>${S.porders.length?S.porders.slice(0,5).map((o,i)=>`<p>#${i+1} ৳${o.total} <button class="addbtn" onclick="reorder(${i})">${tx("ঝুড়িতে দাও","Add to cart")}</button> <button class="addbtn" onclick="printInvoice(${i})">${tx("ইনভয়েস প্রিন্ট","Print invoice")}</button></p>`).join(""):`<p class="note">${pt().empty}</p>`}</div>
 <div class="procard"><h3>${tx("পেমেন্ট রেকর্ড","Payment record")}</h3><p class="note">${tx("শুধু রেকর্ড, কোনো অনলাইন পেমেন্ট গেটওয়ে নয়।","Record only, no online payment gateway.")}</p>
 <label>${tx("মাধ্যম","Method")}</label><select id="payMethod"><option>Cash</option><option>bKash</option><option>Nagad</option></select>
 <label>${tx("টাকা","Amount BDT")}</label><input id="payAmt" type="number"><label>${tx("নোট","Note")}</label><input id="payNote" autocomplete="off">
 <button class="btn" onclick="addPayment()">${t().add}</button>
 <ul class="prolist">${P.payments.map((p,i)=>`<li>${esc(p.method)} · ৳${p.amount} · ${esc(p.note)} <button class="del" onclick="P.payments.splice(${i},1);save();render()">${icon("close")}</button></li>`).join("")}</ul></div></div>`}
function saveSlot(){P.slot={date:val("slotDate"),time:val("slotTime"),type:val("slotType")};save();render()}
function reorder(i){S.cart=JSON.parse(JSON.stringify(S.porders[i].items));save();toast(pt().saved);go("directory")}
function printInvoice(i){const o=S.porders[i];printHTML("Invoice",`<p>${esc(o.name)} · ${esc(o.phone)}<br>${esc(o.addr)}</p><table>${o.items.map(c=>`<tr><td>${esc(c.name)}</td><td>${c.qty}</td><td>৳${c.price*c.qty}</td></tr>`).join("")}<tr><th>${pt().total}</th><th></th><th>৳${o.total}</th></tr></table>`)}
function addPayment(){P.payments.unshift({method:val("payMethod"),amount:num("payAmt"),note:val("payNote")});save();render()}
function shopProHTML(){
 const low=P.stock.filter(x=>(+x.qty||0)<=(+x.low||0));
 return `<h2 class="sec">${icon("shop")}Shop Pro</h2><div class="progrid">
 <div class="procard"><h3>${tx("স্টক","Stock")}</h3><label>${tx("জিনিস","Item")}</label><input id="stName" autocomplete="off">
 <label>${tx("পরিমাণ","Quantity")}</label><input id="stQty" type="number"><label>${tx("কম স্টক সীমা","Low stock limit")}</label><input id="stLow" type="number">
 <label>${tx("মেয়াদ","Expiry")}</label><input id="stExp" type="date"><button class="btn" onclick="addStock()">${t().add}</button>
 ${low.length?`<p class="note">${icon("alert")}${tx("কম স্টক","Low stock")}: ${low.map(x=>esc(x.name)).join(", ")}</p>`:""}
 <ul class="prolist">${P.stock.map((x,i)=>`<li>${esc(x.name)} · ${x.qty} · ${esc(x.exp||"")} <button class="addbtn" onclick="P.stock[${i}].qty=Math.max(0,P.stock[${i}].qty-1);save();render()">-1</button> <button class="del" onclick="P.stock.splice(${i},1);save();render()">${icon("close")}</button></li>`).join("")}</ul></div>
 <div class="procard"><h3>${tx("খাতা, বাকি হিসাব","Khata ledger")}</h3><label>${tx("ক্রেতা","Customer")}</label><input id="khName" autocomplete="off">
 <label>${tx("বাকি টাকা","Due BDT")}</label><input id="khDue" type="number"><label>${tx("জমা টাকা","Paid BDT")}</label><input id="khPaid" type="number">
 <button class="btn" onclick="addKhata()">${t().add}</button>
 <ul class="prolist">${P.khata.map((x,i)=>`<li>${esc(x.name)} · ${tx("বাকি","Due")} ৳${x.due-x.paid} <button class="addbtn" onclick="printReceipt(${i})">${tx("রসিদ প্রিন্ট","Print receipt")}</button> <button class="del" onclick="P.khata.splice(${i},1);save();render()">${icon("close")}</button></li>`).join("")}</ul></div></div>`}
function addStock(){if(!val("stName"))return toast(pt().fill);P.stock.push({name:val("stName"),qty:num("stQty"),low:num("stLow"),exp:val("stExp")});save();render()}
function addKhata(){if(!val("khName"))return toast(pt().fill);P.khata.unshift({name:val("khName"),due:num("khDue"),paid:num("khPaid")});save();render()}
function printReceipt(i){const x=P.khata[i];printHTML(tx("রসিদ","Receipt"),`<p>${esc(x.name)}<br>${tx("বাকি","Due")}: ৳${x.due}<br>${tx("জমা","Paid")}: ৳${x.paid}<br><b>${tx("বাকি আছে","Balance")}: ৳${x.due-x.paid}</b></p>`)}
function hotelProHTML(){
 const sales=P.sales.reduce((a,x)=>a+(+x.amount||0),0);const cost=num("mcCost"),price=num("mcPrice");
 return `<h2 class="sec">${icon("hotel")}Hotel Pro</h2><div class="kpi"><div><b>৳${sales}</b>${tx("আজকের বিক্রি রেকর্ড","Daily sales record")}</div><div><b>${P.kitchen.filter(x=>x.status!=="ready").length}</b>${tx("রান্নাঘরে বাকি","Kitchen pending")}</div><div><b>${P.tables.filter(x=>x.status==="free").length}</b>${tx("খালি টেবিল","Free tables")}</div></div>
 <div class="progrid"><div class="procard"><h3>${tx("টেবিল অবস্থা","Table status")}</h3>
 <label>${tx("টেবিল নম্বর","Table number")}</label><input id="tbName" autocomplete="off"><button class="btn" onclick="addTable()">${t().add}</button>
 <ul class="prolist">${P.tables.map((x,i)=>`<li>${esc(x.name)} · ${esc(x.status)} <button class="addbtn" onclick="cycleTable(${i})">${tx("বদলাও","Change")}</button></li>`).join("")}</ul>
 <h3>${tx("দৈনিক বিক্রি","Daily sales")}</h3><label>${tx("টাকা","Amount")}</label><input id="saleAmt" type="number"><button class="btn alt" onclick="P.sales.unshift({amount:num('saleAmt'),at:new Date().toLocaleDateString()});save();render()">${t().add}</button></div>
 <div class="procard"><h3>${tx("রান্নাঘরের সারি","Kitchen queue")}</h3><label>${tx("খাবার","Dish")}</label><input id="kqName" autocomplete="off">
 <button class="btn" onclick="addKitchen()">${t().add}</button>
 <ul class="prolist">${P.kitchen.map((x,i)=>`<li>${esc(x.name)} · ${esc(x.status)} <button class="addbtn" onclick="cycleKitchen(${i})">${tx("পরের ধাপ","Next")}</button></li>`).join("")}</ul>
 <h3>${tx("মেনু খরচ হিসাব","Menu cost calculator")}</h3><label>${tx("খরচ টাকা","Cost BDT")}</label><input id="mcCost" type="number" oninput="render()">
 <label>${tx("বিক্রির দাম টাকা","Selling price BDT")}</label><input id="mcPrice" type="number" oninput="render()">
 <p><b>${tx("লাভ","Margin")}: ৳${price-cost} ${price?`(${Math.round((price-cost)/price*100)}%)`:""}</b></p></div></div>`}
function addTable(){if(!val("tbName"))return;P.tables.push({name:val("tbName"),status:"free"});save();render()}
function cycleTable(i){const s=["free","occupied","reserved","cleaning"];P.tables[i].status=s[(s.indexOf(P.tables[i].status)+1)%s.length];save();render()}
function addKitchen(){if(!val("kqName"))return;P.kitchen.unshift({name:val("kqName"),status:"new"});save();render()}
function cycleKitchen(i){const s=["new","cooking","ready","served"];P.kitchen[i].status=s[Math.min(s.length-1,s.indexOf(P.kitchen[i].status)+1)];save();render()}
function cateringProHTML(){
 const c=P.catering,total=(+c.guests||0)*(+c.perPlate||0),bal=total-(+c.advance||0);
 const equip=[["ডেকচি","Cooking pots"],["প্লেট","Plates"],["গ্লাস","Glasses"],["চামচ","Spoons"],["টেবিল","Tables"],["চেয়ার","Chairs"],["গ্যাস","Gas"],["পানি","Water"]];
 return `<h2 class="sec">${icon("catering")}Catering Pro</h2><div class="progrid">
 <div class="procard"><h3>${tx("জনপ্রতি হিসাব","Per plate quote")}</h3>
 <label>${tx("অতিথি সংখ্যা","Guest count")}</label><input type="number" value="${c.guests}" onchange="P.catering.guests=parseFloat(this.value)||0;save();render()">
 <label>${tx("জনপ্রতি টাকা","Per plate BDT")}</label><input type="number" value="${c.perPlate}" onchange="P.catering.perPlate=parseFloat(this.value)||0;save();render()">
 <label>${tx("অগ্রিম টাকা","Advance BDT")}</label><input type="number" value="${c.advance}" onchange="P.catering.advance=parseFloat(this.value)||0;save();render()">
 <p style="font-size:19px"><b>${tx("মোট","Total")}: ৳${total}<br>${tx("বাকি","Balance")}: ৳${bal}</b></p>
 <button class="btn" onclick="printHTML('${tx("ক্যাটারিং হিসাব","Catering quote")}','<p>${tx("অতিথি","Guests")}: ${c.guests}<br>${tx("জনপ্রতি","Per plate")}: ৳${c.perPlate}<br><b>${tx("মোট","Total")}: ৳${total}</b><br>${tx("অগ্রিম","Advance")}: ৳${c.advance}<br>${tx("বাকি","Balance")}: ৳${bal}</p>')">${tx("হিসাব প্রিন্ট","Print quote")}</button></div>
 <div class="procard"><h3>${tx("রান্নার প্রস্তুতি তালিকা","Production list")}</h3><ul class="prolist">
 <li>${tx("চাল আনুমানিক","Rice approx")}: ${Math.round(c.guests*0.12)} kg</li>
 <li>${tx("মুরগি আনুমানিক","Chicken approx")}: ${Math.round(c.guests*0.18)} kg</li>
 <li>${tx("তেল আনুমানিক","Oil approx")}: ${Math.round(c.guests*0.04)} L</li>
 <li>${tx("পেঁয়াজ আনুমানিক","Onion approx")}: ${Math.round(c.guests*0.06)} kg</li></ul>
 <p class="note">${tx("আনুমানিক হিসাব, রান্নার ধরন অনুযায়ী বদলাবে।","Estimate only, varies by menu.")}</p>
 <h3>${tx("সরঞ্জাম চেকলিস্ট","Equipment checklist")}</h3>
 ${equip.map(e=>`<label style="font-weight:600"><input type="checkbox" style="width:auto" ${c.equip[e[1]]?"checked":""} onchange="P.catering.equip['${e[1]}']=this.checked;save()"> ${bn()?e[0]:e[1]}</label>`).join("")}</div></div>`}
function patientProHTML(){
 const h=P.health,bmi=h.height&&h.weight?(h.weight/Math.pow(h.height/100,2)).toFixed(1):"-";
 return `<h2 class="sec">${icon("patient")}Patient Pro</h2><div class="progrid">
 <div class="procard"><h3>BMI</h3><label>${tx("উচ্চতা সেমি","Height cm")}</label><input id="bmiH" type="number" value="${h.height||""}">
 <label>${tx("ওজন কেজি","Weight kg")}</label><input id="bmiW" type="number" value="${h.weight||""}">
 <button class="btn" onclick="P.health.height=num('bmiH');P.health.weight=num('bmiW');save();render()">${tx("হিসাব করো","Calculate")}</button>
 <p style="font-size:22px"><b>BMI: ${bmi}</b></p>
 <button class="btn alt" onclick="printDietChart()">${tx("ডায়েট চার্ট প্রিন্ট","Print diet chart")}</button>
 <p class="note">${tx("সাধারণ তথ্য, ডাক্তারের পরামর্শের বিকল্প নয়।","General information, not a substitute for a doctor.")}</p></div>
 <div class="procard"><h3>${tx("খাবার বদলি","Food swaps")}</h3><ul class="prolist">
 <li>${tx("সাদা ভাত বেশি হলে অর্ধেক ভাত, বেশি সবজি","Less white rice, more vegetables")}</li>
 <li>${tx("চিনির চায়ের বদলে চিনি ছাড়া চা","Unsweetened tea instead of sugary tea")}</li>
 <li>${tx("ভাজা খাবারের বদলে সেদ্ধ বা গ্রিল","Boiled or grilled instead of fried")}</li>
 <li>${tx("মিষ্টি পানীয়ের বদলে পানি","Water instead of sweet drinks")}</li></ul>
 <h3>${tx("ওজন ও সুগার লগ","Weight and sugar log")}</h3>
 <label>${tx("ওজন কেজি","Weight kg")}</label><input id="logW" type="number"><label>${tx("সুগার","Sugar")}</label><input id="logS" type="number">
 <button class="btn" onclick="addHealthLog()">${t().add}</button>
 <ul class="prolist">${h.logs.map((x,i)=>`<li>${esc(x.at)} · ${x.weight} kg · ${tx("সুগার","Sugar")} ${x.sugar} <button class="del" onclick="P.health.logs.splice(${i},1);save();render()">${icon("close")}</button></li>`).join("")}</ul></div></div>`}
function addHealthLog(){P.health.logs.unshift({at:new Date().toLocaleDateString(),weight:val("logW"),sugar:val("logS")});save();render()}
function printDietChart(){const d=DIETS[S.diet.cond]||DIETS.general;printHTML(tx("ডায়েট চার্ট","Diet chart"),`<p>${L(d.label)}</p><h3>${pt().avoid}</h3><ul>${d.avoid.map(a=>`<li>${L(a)}</li>`).join("")}</ul><p>${tx("সাধারণ তথ্য, ডাক্তারের পরামর্শের বিকল্প নয়।","General information, not a substitute for a doctor.")}</p>`)}
function backupHTML(){
 return `<h2 class="sec">${icon("file")}${tx("ডেটা ব্যাকআপ","Data backup")}</h2><div class="procard">
 <p class="note">${tx("সব ডেটা এই ব্রাউজারেই থাকে। ব্যাকআপ ফাইল নিজের কাছে রাখো।","All data stays in this browser. Keep your backup file safe.")}</p>
 <button class="btn" onclick="exportData()">${tx("ব্যাকআপ ডাউনলোড","Download backup")}</button>
 <label>${tx("ব্যাকআপ ফিরিয়ে আনো","Import backup")}</label><input type="file" accept=".json,application/json" onchange="importData(this)">
 <button class="btn alt" onclick="if(confirm('${tx("Pro ডেটা মুছবে?","Delete Pro data?")}')){S.pro={};location.reload()}">${tx("Pro ডেটা মুছো","Delete Pro data")}</button></div>`}
function exportData(){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(S,null,2)],{type:"application/json"}));a.download="rannaghor-backup.json";a.click();URL.revokeObjectURL(a.href)}
function importData(input){const f=input.files[0];if(!f)return;f.text().then(txt=>{try{const data=JSON.parse(txt);if(!data||typeof data!=="object")throw 0;S=data;save();toast(pt().saved);location.reload()}catch(e){toast(tx("ভুল ফাইল","Invalid file"))}})}
function proHTML(){
 const tabs=[["mess","mess","Mess Pro"],["recipe","recipe","Recipe Pro"],["directory","directory","Directory Pro"],["order","box","Order Pro"],["shop","shop","Shop Pro"],["hotel","hotel","Hotel Pro"],["catering","catering","Catering Pro"],["patient","patient","Patient Pro"],["backup","file",tx("ব্যাকআপ","Backup")]];
 view.proTab=view.proTab||"mess";
 const body={mess:messProHTML,recipe:recipeProHTML,directory:directoryProHTML,order:orderProHTML,shop:shopProHTML,hotel:hotelProHTML,catering:cateringProHTML,patient:patientProHTML,backup:backupHTML}[view.proTab]();
 return `<h1 style="font-size:28px;margin:4px 0 6px;color:#F08630">${icon("platform")}Rannaghor Pro</h1>
 <p class="note">${tx("সব হিসাব এই ডিভাইসেই সেভ হয়। নমুনা তালিকা নমুনাই, আসল ব্যবসা নয়।","Everything saves on this device. Sample listings stay sample, not real businesses.")}</p>
 <div class="protabs">${tabs.map(x=>`<button class="chip ${view.proTab===x[0]?"on":""}" onclick="view.proTab='${x[0]}';render()">${icon(x[1])} ${x[2]}</button>`).join("")}</div>${body}`}
const _renderProBase=render;
render=function(){
 if(view.page==="pro"){
  document.documentElement.lang=S.lang;document.getElementById("langbtn").textContent=bn()?"English":"বাংলা";
  document.getElementById("app").innerHTML=(window.PAGE&&window.PAGE.head?pageHeadHTML(window.PAGE.head):"")+proHTML()+footerHTML();
  const nav=[["home","home",t().home],["directory","directory",bn()?"ডিরেক্টরি":"Directory"],["mess","mess",bn()?"মেস":"Mess"],["catering","catering",t().catering],["bazar","bazar",t().bazar],["pro","platform","Pro"],["platform","platform",pt().platform],["more","company",bn()?"কোম্পানি":"Company"]];
  document.getElementById("nav").innerHTML=navHTML();
  return;
 }
 _renderProBase();
 
};

if(window.PAGE){view.page=window.PAGE.page||"home";if(window.PAGE.company)view.company=window.PAGE.company;if(window.PAGE.proTab)view.proTab=window.PAGE.proTab;if(location.hash){const h=location.hash.slice(1);if(view.page==="company")view.company=h;else if(["plan","diet","tracking","addbiz"].includes(h))view.page=h}}
render();
