// ============================================================
//  assets/community.js — Community Knowledge Hub
//
//  HOW TO ADD A POST (takes 3 minutes):
//  1. Copy any post object below
//  2. Paste it at the TOP of the POSTS array
//  3. Fill in:
//       id:       'post-XXX'  ← increment the number
//       slug:     'short-readable-url-slug'  ← lowercase, hyphens,
//                 no emoji — this becomes /community/<slug>.html
//       category: 'lifehacks' | 'qa' | 'news'
//       date:     'August 2026'
//       tag:      'tip' | 'visa' | 'news'
//       title:    'Your title'
//       body:     `Your content` (no backticks inside the body text)
//  4. Save
//  5. Run: python3 _builder/community_generator.py
//     This creates /community/<slug>.html — a real, indexable page
//     for the post, so it can rank in Google on its own.
//  6. git push (commit both community.js AND the new /community/*.html file)
//  Both index.html and community.html auto-update — no extra steps.
// ============================================================

const POSTS = [
  // ── ADD NEW POSTS AT THE TOP ────────────────────────────── 
  {
    id: 'post-045',
    slug: 'christmas-in-china-2026',
    category: 'news',
    date: '25 December 2026',
    tag: 'news',
    title: '🎄 Merry Christmas from China! I have a present for you',
    body: `🎄 Merry Christmas from China!

It's not a public holiday here, so today is a normal Friday. But the malls go all out with trees and lights, and on Christmas Eve some people give each other apples. Why? Christmas Eve is 平安夜 (píng'ān yè), "peaceful night", and apple is 苹果 (píngguǒ). Píng and píng!

YOUR PRESENT
For 49 countries, visa-free entry to China now runs to the end of 2028. My post about the extension explains what that means for you. US friends, this one isn't for you, but check out the 240-hour transit on our Visa page.

Thinking of coming in 2027? Tell me where, and I'll tell you what to watch out for.

Your friend in China, Kat`
  },
  {
    id: 'post-044',
    slug: 'chinese-cuisine-unesco-heritage-list',
    category: 'news',
    date: '2 December 2026',
    tag: 'news',
    title: '🥟 Chinese cuisine is now on UNESCO\'s heritage list — here is how to eat like it',
    body: `🥟 Chinese cuisine is now on UNESCO's heritage list

On 1 December 2026, UNESCO added Chinese cuisine to its Representative List of the Intangible Cultural Heritage of Humanity. The decision was made at a UNESCO committee meeting in Xiamen. If you are planning a trip, this is a good excuse to plan it around food.

WHAT WAS ACTUALLY RECOGNISED
Not one dish. The official title is "Chinese cuisine: knowledge and practices of the Chinese people regarding the preparation and enjoyment of food". It covers the whole system: how people choose, prepare, combine and cook ingredients, and how they share a meal. The nomination drew on 82 nationally recognised heritage elements from across China. With this listing, China has 46 elements on UNESCO's heritage lists, the most of any country. It joins traditional tea processing (2022) and Spring Festival (2024).

WHAT IT MEANS FOR YOUR TRIP
Nothing changes at the border, in restaurants or on your bill. There are no new rules and no new prices. What it does confirm is what every visitor finds out quickly: "Chinese food" is not one cuisine. It is dozens of regional ones. Hot pot in Chengdu, dim sum in Guangzhou, Peking duck in Beijing and hand-pulled noodles in Lanzhou are completely different experiences.

HOW TO EAT WELL
- Eat the local speciality in each city. Our Cities page shows what each place is best for, so you can pick stops partly by food.
- Use Dianping to see where locals queue. Our Dianping guide explains how, even if you cannot read Chinese.
- Order a few dishes to share. Meals are usually family-style, so a group gets to try far more.
- Sort out payment before you fly. Kory arrived with only foreign cards and was stuck without cash. Set up Alipay or WeChat Pay at home and test it.

WHAT NOT TO DO
- Don't expect the "Chinese food" from home. Many dishes you know are local adaptations, and the real menu will surprise you.
- Don't eat only at restaurants next to the big sights. Walk two streets away and prices and quality both improve.
- Don't panic if there is no English menu. Use the picture menu or the QR menu, and download a translation app before you fly. Our food guide has the details.

Updated December 2026.`
  },
  {
    id: 'post-043',
    slug: 'china-visa-free-extended-2028',
    category: 'news',
    date: '2 December 2026',
    tag: 'visa',
    title: '🇨🇳 China extends 30-day visa-free entry for 49 countries until 31 December 2028',
    body: `🇨🇳 China extends 30-day visa-free entry until 31 December 2028

Big news if you are planning a trip for 2027 or 2028. On 1 December 2026, China's Foreign Ministry announced that visa-free entry for 49 countries now runs until midnight on 31 December 2028. Before this, most of these countries were due to expire on 31 December 2026. That is two more years of certainty for your planning.

WHAT CHANGED
Only the end date. Ordinary passport holders from the 49 countries can still enter for up to 30 days for tourism, business, visiting family or friends, exchange visits, or transit. Brunei also has 30-day visa-free entry, with no end date set. Russia's end date moves from 2027 to 2028 as well.

WHO IS COVERED
The list includes the UK, Canada, Australia, New Zealand, Ireland, Japan, South Korea, Germany, France, Italy, Spain and much of Europe, plus Brazil, Argentina, Chile, Peru, Uruguay and several Gulf countries. The United States is not on the list. Check our Visa page for your country before you book.

HOW THE 30 DAYS WORK
- The count starts the day after you arrive.
- You can make repeat visa-free trips, as long as each visit follows the rules.
- No work, study or journalism on visa-free entry.
- If you want to stay longer than 30 days, you need a visa before you fly.

WHAT NOT TO DO
- Don't assume the policy is permanent. It is extended, not made permanent, so check again before booking trips beyond 2028.
- Don't skip the arrival card. It is free, and you can fill it in before you fly or on arrival on the official National Immigration Administration website.
- Don't arrive without paperwork. Chinese authorities recommend carrying your hotel booking, onward ticket or an invitation letter.
- Don't mix this up with the 240-hour transit policy. That is a separate rule for people passing through China to a third country.

Source: China's Ministry of Foreign Affairs consular notice of 1 December 2026, also reported by Reuters. Updated December 2026.`
  },
  {
      id: 'post-042',
      slug: 'zhangjiajie-fog-keep-nights-flexible',
      category: 'lifehacks',
      date: '18 November 2026',
      tag: 'lifehacks',
      title: 'Do not lock all your Zhangjiajie nights — fog can wipe the views out',
      body: `🌫️ Do not lock all your Zhangjiajie nights — fog can wipe the views out
      
      You booked four nights in Zhangjiajie for the Avatar mountains — and fog takes all four.
      
      THE TRAP
      Zhangjiajie is fog-sensitive: the pillar views and Tianmen Mountain can be a complete washout. One first-timer on a 20-day trip cut Zhangjiajie from 4 nights to 1 because of heavy fog — he could not see Heaven's Gate from Tianmen Mountain at all, skipped the Avatar mountains entirely, and moved on early. If every night is locked in one place, there is nowhere to move to.
      
      THE FIX
      Give Zhangjiajie 2–3 nights in good weather, but keep the rest flexible. Book somewhere you can cancel, and keep Wulong or Chongqing as your fallback — the same traveller found both only cloudy, not fogged out, and 4 nights in Chongqing worked well. Check the mountain forecast the morning you go, not the week before, and go up on the clearest day you have.
      
      ONE MORE TRAP
      Do not try to rescue a fogged-out day by staying longer in the same place and hoping it clears — move on, and come back to the mountains on a clear day if your route allows it. A fog plan matters more than the day count.`
  },
  {
      id: 'post-041',
      slug: 'google-maps-amap-baidu-maps-china',
      category: 'lifehacks',
      date: '17 November 2026',
      tag: 'lifehacks',
      title: 'Do not use Google Maps in China — use Amap or Baidu Maps',
      body: `🗺️ Do not use Google Maps in China — use Amap or Baidu Maps
      
      You land in China, open the map app you always use — and it does not work.
      
      THE TRAP
      Google Maps is blocked on mainland China networks, so it will not load properly when you arrive. Even with a VPN, the places are outdated, the metro routes are thin, and your location dot can sit hundreds of metres from where you actually are. The app you trust at home is the one to leave behind.
      
      THE FIX
      Before you fly, download Amap — Gaode Maps (高德地图), listed as AMap Global in overseas app stores. It has had an English version since January 2025: install it, switch Me > Settings > General > Language > English, and the main services work without logging in. It covers walking, metro, bus and driving in one place. Save your hotel with its Chinese name before you go, and test one route at home so you know it works. Baidu Maps is the other big local app and a good backup, but its search and reviews stay mostly Chinese — so start with Amap. On iPhone, Apple Maps works as a second backup.
      
      ONE MORE TRAP
      Do not rely on typing English place names — search in these apps works best in Chinese. Save the places you plan to visit with their Chinese names, or screenshot them before you go. And download the app before you fly: Google Play will not load once you are in China.`
  },
  {
      id: 'post-040',
      slug: 'outlook-works-in-china-no-vpn-needed',
      category: 'lifehacks',
      date: '16 November 2026',
      tag: 'lifehacks',
      title: 'Outlook works in China — no VPN needed',
      body: `📧 Outlook works in China — no VPN needed
      
      Outlook went down worldwide a few days ago — and that is exactly why this one matters for your trip.
      
      THE TRAP
      Your flight, hotel and ticket confirmations all live in your inbox. If the only way you can reach them in China is through a VPN, and the VPN will not connect on hotel Wi-Fi — or you never set it up before you landed — those confirmations are out of reach right when you need them most.
      
      THE FIX
      Outlook is not blocked on mainland China networks. It opens on hotel Wi-Fi and on a local SIM with no VPN needed. Before you fly, move your travel bookings to an Outlook address — forward the confirmations while you are still at home — sign in once, and check they are there. Then you can open your inbox on arrival like normal.
      
      ONE MORE TRAP
      That outage is the exception that proves the rule: it was on Microsoft's side, not a China block — and it still left people locked out of their inboxes for hours. And Outlook can be slow in China at busy times, so do not rely on a live inbox at the gate — screenshot your tickets and save offline copies before you leave the hotel.`
  },
  {
      id: 'post-039',
      slug: '12306-seat-map-check-before-you-pay',
     category: 'lifehacks',
      date: '15 November 2026',
      tag: 'lifehacks',
      title: '12306 seat choice is not always random — check for the seat map before you pay',
      body: `🚆 12306 seat choice is not always random — check for the seat map before you pay

      You booked your train in English and got the seat you did not want — not bad luck, just the English version.

      THE TRAP
      The English version used to assign your seat at random, and on some trains it still does. But it now shows a Select Seat grid on many high-speed trains — so "English = no choice" is no longer true for every train.

      THE FIX
      At checkout, look for "Select Seat" (选座) before you pay. If the grid is there, tap A or F for a window, C or D for an aisle (B is the middle seat). If it is greyed out or missing, switch to the Chinese version (标准版) in Settings — that still shows the preference most reliably. Either way it is a request, not a guarantee: if your preferred spot is gone, the system assigns one at random.

      ONE MORE TRAP
      One traveller reported the payment button stalling on 12306 at the last step. If it happens to you, do not keep tapping it — try Trip.com as a backup (check the fee line at checkout, it varies) or use browser translation on the Chinese site instead.`},

  {
    id: 'post-038',
    slug: 'tiananmen-square-free-but-book-it',
    category: 'lifehacks',
    date: '12 November 2026',
    tag: 'lifehacks',
    title: 'Tiananmen Square is free — but you still need to book it',
    body: `🏛️ Tiananmen Square is free — but you still need to book it

You booked the Forbidden City, so you can walk across the square to get there — right? Not without a second booking.

THE TRAP
Tiananmen Square has no ticket, but entry needs a free real-name reservation, made 1 to 7 days ahead — and there is no same-day booking. A Forbidden City ticket does not get you into the square, and a square reservation does not get you into the Forbidden City or the National Museum. Book each one separately, or you can be turned away at the security perimeter before you even reach the gate you came for.

THE FIX
Book in the official WeChat mini-program 天安门广场预约参观, under Personal Reservation, with the name and passport number exactly as printed on your passport. Pick the time slot that matches when you actually want to be there — dawn for the flag-raising, then morning, afternoon or evening — and follow the date, slot and entrance on your booking. The web platform does not accept overseas phone numbers, so use the mini-program; if you have no WeChat, someone else can book for you with your passport details. Bring the physical passport you booked with — digital copies are not accepted at the checkpoints.

ONE MORE TRAP
Set up WeChat at home, before you travel: a brand-new account that suddenly appears in Beijing can be restricted, and you do not want to be sorting that out the night before your visit. And allow plenty of time — there are several ID and security checks before you set foot on the square, so do not plan a tight connection to your Forbidden City entry time.`
  },
  {
    id: 'post-037',
      slug: '240-hour-visa-free-transit-china-middle-stop',
      category: 'lifehacks',
      date: '9 November 2026',
      tag: 'lifehacks',
      title: '240-hour visa-free transit: 10 days in China — but only if China is the middle stop',
      body: `🛂 240-hour visa-free transit: 10 days in China — but only if China is the middle stop

      If you are flying through China on the way somewhere else, you may not need a visa at all — but get the route wrong and the airline can stop you at check-in.

      THE TRAP
      The 240-hour transit lets passport holders from 57 countries stay in China up to 10 days without a visa — but China has to be the middle stop. Fly home the way you came, with China as a return leg to the same country, and it does not count as transit. And the 240 hours do not start when you land: the clock starts at midnight on the day after you arrive.

      THE FIX
      Before you book, check three things: your passport is on the 57-country list, your onward ticket goes to a third country or region (US → China → Japan works; US → China → US does not), and you enter through one of the 65 eligible ports. Bring a passport valid for at least three months and a confirmed onward ticket with a date and a seat, and keep your trip inside the 24 provinces the scheme covers.

      ONE MORE TRAP
      Do not confuse this with the 30-day visa-free entry — if your passport is on that list, you do not need the transit route at all. The transit route matters most if you are American, Canadian, Mexican, Brazilian, Chilean or Argentine. And check the list again close to departure: it changed as recently as August 2026, when Kyrgyzstan and Vietnam were added. Border control decides on arrival, so confirm your route before you book.`
  },
  {
      id: 'post-036',
      slug: 'forbidden-city-tickets-8pm-7-days-ahead',
      category: 'lifehacks',
      date: '8 November 2026',
      tag: 'lifehacks',
      title: 'Forbidden City tickets: book at 8pm, exactly 7 days ahead — or you don’t get in',
      body: `🏯 Forbidden City tickets: book at 8pm, exactly 7 days ahead — or you don’t get in
      
      If the Forbidden City is on your Beijing list, don’t leave the ticket until arrival day.
      
      THE TRAP
      There are no tickets at the gate and no same-day tickets. Every date goes on sale at 20:00 Beijing time, exactly 7 days before — so if you want next Sunday, your moment is 8pm this Sunday. Turn up without a booking and you will spend the morning on Tiananmen Square instead.
      
      THE FIX
      Set an alarm for 19:58, seven days before your visit, and book on the official Palace Museum site (English version) or its WeChat mini-program, with a passport number for every visitor — then bring that same original passport to the gate. Pick the morning or afternoon session when you book, and note the morning session must enter by 12:00. In winter the ticket is ¥40.
      
      ONE MORE TRAP
      The Forbidden City is closed every Monday, so don’t burn your 8pm booking on a Monday visit. And if your date shows sold out at 20:02, check again around 20:20 — unpaid orders time out and come back. If it is still gone, pick another day rather than paying a reseller a big markup: the museum says it has authorised no third-party seller.`
  },
  {
        id: 'post-035',
    slug: 'set-up-vpn-before-you-land',
    category: 'lifehacks',
    date: '6 November 2026',
    tag: 'lifehacks',
    title: 'Set up your VPN before you land — you can’t download it in China',
    body: `📵 Set up your VPN before you land — you can’t download it in China
    
    If you use Google, WhatsApp, Instagram or Gmail, don’t leave your VPN until arrival day.
    
    THE TRAP
    VPN websites and the app-store pages for VPN apps mostly won’t load once you’re in China — so landing and trying to download one leaves you stuck with no Google Maps, no WhatsApp and no Instagram. Google Play needs a VPN to work there too, so any missing Android app has the same problem.
    
    THE FIX
    Subscribe, install and sign in at home, on every device you’re taking — then connect once before you board and load a page, to prove it works. If your app offers an obfuscation or stealth mode, switch it on before you travel: plain VPN traffic is spotted and dropped more easily. Before you fly, also download your offline maps, your hotel address in Chinese, and the Google Translate offline Chinese pack — all the things you’ll want on arrival day when the connection is at its worst.
    
    ONE MORE TRAP
    No single VPN works all the time — hotel Wi-Fi, mobile data and sensitive dates all behave differently, and even the best-known ones drop. Keep a second VPN from a different company installed as backup, and save its setup steps and support contact offline: password-reset emails usually go to the Gmail you can’t open without the VPN working.
    — Kat`},
  {
    id: 'post-034',
    slug: 'metro-qr-changes-city-to-city',
    category: 'lifehacks',
    date: '5 November 2026',
    tag: 'lifehacks',
    title: 'Your metro QR stops working when you change city — switch it first',
    body: `🚇 Your metro QR stops working when you change city — switch it first
    
    If you're travelling between Chinese cities, don't assume the code that opened the last metro gate will open the next one.
    
    THE TRAP
    The code you use at a metro gate is not your normal shop-payment code — it's a separate Transport QR, and it's city-specific. The Beijing code doesn't work in Shanghai, and vice versa. Open the old city's code at a new city's gate and you'll be stuck at the barrier, not just delayed.
    
    THE FIX
    In Alipay, go to Transport (出行) and switch the city at the top before you ride, then activate that city's code. Do it before you get to the station, not underground with no signal, and open the code live at the gate — don't rely on a screenshot. Bus and metro can need separate codes in some cities, so check both if you plan to ride both.
    
    ONE MORE TRAP
    Not every smaller city is in the network, and a card that pays fine in a shop won't automatically work for every city's transport. Keep a little cash or be ready to buy a single-journey ticket at the station machine as backup, and keep WeChat Pay set up too — if one app's transport code fails, the other is your fallback.
    — Kat`},
  {
    id: 'post-033',
    slug: '12306-train-tickets-passport-15-days',
    category: 'lifehacks',
    date: '4 November 2026',
    tag: 'lifehacks',
    title: '12306 train tickets: verify your passport first, then count back 15 days',
    body: `🚆 12306 train tickets: verify your passport first, then count back 15 days
    
    If you're planning China trains, don't start on ticket day.
    
    THE TRAP
    Tickets on the official 12306 system normally go on sale only 15 days before departure — so a booking site offering a confirmed seat months ahead is holding a request, not a ticket. And you cannot buy until your identity is verified, which is not instant.
    
    THE FIX
    Register on the English site (12306.cn/en) with your foreign passport well before sale day, and let the verification clear — sources report anything from same-day to a few working days for a manual photo review. Use the name exactly as on your passport, and bring that same original passport to travel: on domestic routes it is your ticket, with no paper ticket to collect. If an automatic gate won't read it, use the staffed lane beside it.
    
    ONE MORE TRAP
    Online sales run roughly 05:00 to 01:00 Beijing time (to 23:30 on Tuesdays), so don't assume you can buy at any hour. Check the date calendar inside 12306 itself for the last day on sale for your route.
    — Kat`},
  {
        id: 'post-032',
    
        slug: 'test-alipay-wechat-pay-before-you-fly',
        category: 'lifehacks',
        date: '3 November 2026',
        tag: 'lifehacks',
        title: '💳 Test Alipay and WeChat Pay before you fly — not on arrival day',
        body: `🇨🇳 Kat's Hacks — If you're going to China, don't let your first payment be at a shop counter.
        
        THE TRAP
        One card is not enough, and one app is not enough. In the comments on a recent first-timer trip report, a reader failed on both Alipay and WeChat Pay with only one card linked, getting “payment failed, not available in your region”. And a shop may only take one of the two apps — the traveller in that report paid with Alipay 95% of the time, but twice only WeChat Pay worked.
        
        THE FIX
        Months before you fly, link two cards to both apps and do a small test transaction (the example in that thread was 1 RMB). If a card or region fails, you want to find out at home, not at the till. The same traveller found no need to turn off an eSIM to pay, and the metro QR inside Alipay worked throughout.
        
        ONE MORE TRAP
        A successful test at home is the point — don't skip it because the apps look set up. Test both, with two cards, before you fly.
        
        — Kat`
  },
  {
        id: 'post-031',
        slug: 'beijing-ginkgo-avenue-monday',
        category: 'lifehacks',
        date: '2 November 2026',
        tag: 'lifehacks',
        title: '🍂 In Beijing this week? Go golden — while it lasts',
        body: `🇨🇳 Kat's Hacks — Beijing's ginkgo avenues turn gold in early to mid-November, and the famous one outside the east wall of the Diaoyutai State Guesthouse (Sanlihe Road, Haidian) is the classic: a street of golden leaves, not a ticketed museum.

            THE MONDAY FIX
                Monday is the awkward day in Beijing — the Forbidden City and many museums close. This avenue is a street outside, so a Monday stroll still works. Save the palace for another day.

                    THE TRAP
                        Don't leave it for a weekend afternoon. Go on a weekday morning, when the light is best and the crowds are thinner.`
  },
  {
        id: 'post-030',
        slug: 'china-big-sights-winter-hours-1-november',
        category: 'lifehacks',
        date: '1 November 2026',
        tag: 'lifehacks',
        title: '🕰️ On 1 November, China\'s big sights switch to winter hours — don\'t trust the summer timetable',
        body: `🇨🇳 Kat's Hacks — If you are in China this weekend, check the date on any opening-hours page before you plan around it. 1 November is the switch-over day.
        
        THE TRAP
        Take the Forbidden City in Beijing: from 1 November it closes at 16:30, not 17:00, and the ticket drops from ¥60 to ¥40. Arrive on a summer timetable and you can lose the last, quietest hour of the day — or arrive too late altogether. Other parks and museums shorten their hours around the same date, so one old blog post can throw off a whole day's plan.
        
        THE FIX
        Check the venue's own page or your booking confirmation for the exact date you are going, not just the season. Book the big sights online in advance with your passport — there is no guaranteed ticket at the gate — and go in the morning, when you have the full day in hand.
        
        ONE MORE TRAP
        The Forbidden City is closed every Monday. That means Monday 2 November is a no-go, even though Sunday 1 November is open. Don't put your one Beijing palace day on a Monday.`
  },
  {
      id: 'post-029',
      slug: 'double-11-delivery-traffic-jam-travellers',
      category: 'lifehacks',
      date: '30 October 2026',
      tag: 'lifehacks',
      title: '🛍️ Double 11 is not just a sale — it\'s a delivery traffic jam',
  body: `🇨🇳 Kat's Hacks — If you are in China in late October or early November, you will see Double 11 (11.11) everywhere. It is China's biggest shopping festival, and it no longer lasts one day — pre-sales and deals now run for weeks, peaking on 11 November.
  
  THE TRAP FOR TRAVELLERS
  Ordering to your hotel sounds easy, until it isn't. Deliveries can slow down badly around the peak, a parcel can arrive after you have checked out, and a parcel locker code can expire if you leave it past its free storage time.
  
  THE FIX
  Only order what you can actually receive: give the hotel your name in the booking plus a working phone number, ask the hotel first if they hold parcels for guests, and don't order anything important in the few days before you move city or fly home. If you are only passing through, shop in-store instead — the sale prices are in malls too.
  
  ONE MORE TRAP
  Don't pay a deposit (定金) just because the banner looks cheap. Check whether it is refundable, when the final payment is due, and whether you can return it — a deposit on something you won't be in China to collect is money lost, not money saved.
  
  SO WHAT SHOULD YOU ACTUALLY BUY IN CHINA?
  If you are not Chinese, this is the shopping list I would start with. The old answer was tea, silk and porcelain. The new answer is bigger than that — drones, phones, action cameras and designer toys are now replacing the classic gifts on foreign visitors' lists, alongside the classics that still work.
  
  1. Smart electronics and gadgets — Xiaomi and Huawei phones and earbuds, DJI drones, action cameras, power banks, robot vacuums. Great value, and some models are not sold abroad yet.
  2. Designer toys and cultural creative goods — blind boxes, museum and panda magnets, canvas bags and bookmarks. Light, easy to carry, and very popular with younger travellers.
  3. Chinese beauty (C-beauty) — Herborist, Florasis and similar brands, plus sheet masks and serums. Much cheaper here than abroad.
  4. Tea, plus a tea set — Longjing from Hangzhou, Pu'er from Yunnan, oolong from Fujian, plus a gaiwan or small teapot. Taste first at a tea market before you buy.
  5. Silk — scarves, qipao, bedding and embroidered pieces from Suzhou and Hangzhou. Classic, light, and easy to gift.
  6. Streetwear, fashion and accessories — Taobao is strongest here: hoodies, sneakers, rings, necklaces, sunglasses and bags. Check size charts carefully, sizing varies a lot.
  7. Porcelain and ceramics — Jingdezhen blue—and-white tea sets, cups and vases. Beautiful, but pack them very carefully or ship them.
  8. Home and lifestyle small goods — storage organizers, kitchen tools, lamps and decor. Great value on Taobao, and a top seller on 1688 in bulk.
  9. Snacks and food gifts — White Rabbit candy, moon cakes, local snacks and Chongqing hotpot base. Check your home country's food import rules first.
  10. Traditional crafts and jewellery — freshwater pearls, calligraphy, folding fans, Chinese knots and terracotta replicas. For jade, only buy with certification — it is hard to judge genuine, fairly-priced jade in markets.
  
  WHERE TO BUY WHAT
  In person in China for tea, silk, porcelain and crafts, and official brand stores for electronics. Taobao for single pieces delivered to your hotel. 1688 is wholesale and bulk only, usually minimum orders and domestic shipping, so tourists usually need an agent or forwarder. AliExpress and Amazon are easier from abroad, but usually cost more for the same item, with less variety.
  
  DON'T BUY
  Fake antiques sold as genuine, counterfeit luxury goods, uncertified natural jade, and ivory or animal-product items, which are banned for export.`},
{
      id: 'post-028',
      slug: 'halloween-in-china-party-not-holiday',
      category: 'lifehacks',
      date: '29 October 2026',
      tag: 'lifehacks',
      title: '🎃 Halloween in China is a party, not a holiday — go to the party, don\'t knock on doors',
  body: `🇨🇳 Kat's Hacks — If you are in China on Saturday 31 October, do not plan your night around trick-or-treating. It works differently here, and it can still be a brilliant night out if you go where the party actually is.
  
  
  NOT A HOLIDAY
  Halloween is not a public holiday in mainland China. Shops, transport and services run normally on 31 October, so plan it as a night out, not a day off. That is also why it feels quieter than you might expect during the day: most people are at work or school, and the costumes only come out in the evening.
  
  
  WHERE THE FUN ACTUALLY IS
  Go to the organised events: theme parks, malls, and bars in big cities like Beijing, Shanghai and Guangzhou. That is where the costumes, parties and treat trails are. Theme parks usually run seasonal decorations and evening shows, malls often have family-friendly activities and photo spots, and bars in the big-city nightlife areas are where adults dress up and go out in groups.
  
  Check the venue's official app or page for that night's schedule before you go, and check its costume rules too. Some parks do not allow full-face masks, and some venues have their own rules about props, face paint, or entry after a certain time. A quick check saves you a wasted trip in costume.
  
  
  WHAT A NIGHT OUT LOOKS LIKE
  Expect a Saturday-night crowd, especially after dinner. Arrive a little early if you want photos without a queue, and expect to queue for popular rides, photo spots and bars. If you are going to a theme park, buy tickets in advance through the official app if you can, and keep your booking confirmation and ID handy. If you are heading to a mall event with children, go in the late afternoon or early evening, when family activities are usually running and it is easier to get around.
  
  
  THE TRAP TO AVOID
  Do not expect door-to-door trick-or-treating in an ordinary neighbourhood. That is not how it works here, and knocking on strangers' doors will just confuse everyone. Children in China usually experience Halloween at school, at a mall event, or at a theme park, not on their own street. If you see a treat trail advertised, that is the organised version: follow the venue's route, not a random residential block.
  
  
  COSTUME TIPS THAT WORK HERE
  Pick a costume you can actually walk, sit and queue in for hours, and wear comfortable shoes. Late October evenings can be cool in the north and mild but damp in the south, so layer up underneath if you are out late. Choose a mask you can lift easily for security checks and ID checks, and leave anything that looks like a uniform or a weapon at home. Keep face paint simple enough that you can still be recognised if staff need to check your ticket or ID.
  
  
  GETTING THERE
  Travel in your normal clothes and carry your costume, mask and props in a bag until you reach the venue. Metro security checks still apply, and anything that looks like a uniform or a weapon is a bad idea on public transport. Pack light, keep your phone charged for maps and ride-hailing, and agree a meeting point with friends before you go in, because big venues get crowded and phone signal can be patchy inside.
  
  
  IF YOU ARE WITH KIDS
  Stick to the organised options. A mall or theme park event gives children the dress-up, treats and photos without the awkwardness of knocking on doors. Bring a small bag for treats, a change of layers for the evening, and snacks and water, because queues and walking add up fast. If your child is in a school in China, ask the school first: many schools run their own Halloween activity, and that is often the easiest and most local way to join in.
  
  
  A SIMPLE PLAN FOR 31 OCTOBER
  In the afternoon, check your venue's official page for that night's hours, costume rules and ticket situation. In the early evening, head to a mall or theme park event if you are with kids, or meet friends for dinner first if you are going out later. Travel in normal clothes, change at the venue, and plan your way home before the night gets late, especially if you are relying on the metro.
  
  Halloween in China is not about the street. It is about the party you choose to go to. Pick one venue, check its rules, dress up properly, and you will have a much better night than wandering around hoping for trick-or-treating that was never going to happen.`
  },{

    
    id: 'post-027',
    slug: 'winter-tibet-free-attractions-2026',
    category: 'news',
    date: '16 October 2026',
    tag: 'news',
    title: '🏔️ Winter Tibet 2026–27: Free Entry Deals and What Foreigners Need First',
    body: `🇨🇳 China News — If Lhasa has been on your list but peak-season prices and crowds put you off, winter is the window. Here's what's on offer and the one thing foreigners must sort out first.

THE DEAL

The "Winter Tibet" promotion runs from 15 October 2026 to 15 March 2027. During this period, A-level attractions across the Tibet Autonomous Region are free to enter, except temple and monastery sites. Flights are cheaper too. Deals seen so far include Chongqing to Lhasa around ¥409 one-way, Kunming about ¥499 and Xi'an about ¥529, compared with roughly ¥1,800 for a direct flight in July and August.

Free means the ticket only. Shuttle buses (for example at Namtso) and extras are still paid, and big sites like the Potala Palace still require advance, passport-based booking. The Potala Palace has been free to enter in past winter seasons, and the Lhasa Tourism notices point the same way this year. Check the official Potala ticketing mini program before you finalise dates, because rules and hours change.

FIRST, THE PERMIT (FOREIGNERS ONLY)

Foreign passport holders need a Tibet Travel Permit to enter the region, and you cannot apply for it yourself. It must be arranged through a licensed travel agency, and in practice you travel with a pre-booked itinerary and a guide. Without the permit, airlines and trains won't let you board for Lhasa. Start at least three weeks before you fly, get quotes from two or three agencies, and ask exactly what is included.

WHAT TO SEE

Potala Palace — The icon. Winter light on the white and red walls against a deep blue sky is the shot. Winter hours are about 9:30 to 15:20, closed Mondays. No same-day tickets. No photos inside.

Jokhang Temple and Barkhor Street — The heart of old Lhasa. Barkhor Street is free to walk, and in winter it is mostly locals and prayer wheels. Temples like the Jokhang are generally excluded from the free list, so expect to pay at the door.

Norbulingka and the Tibet Museum — Next-door neighbours. The museum is the fastest way to understand everything else, and it's warm and quiet in winter.

Namtso — About two hours from Lhasa. The lake freezes into deep blue ice in winter. Go with a driver or tour and confirm road conditions first.

A SIMPLE 4-DAY PLAN

Day 1 — Land and rest. Easy walk only.
Day 2 — Potala Palace with your booked slot, then Jokhang and Barkhor.
Day 3 — Tibet Museum and Norbulingka.
Day 4 — Namtso, only if you feel fine and the road is open.

WHAT NOT TO DO

- Don't try to book Tibet like a normal city trip. No permit, no Lhasa.
- Don't fly in and go straight to Namtso. Lhasa is at 3,650 m, so give yourself one to two days to adjust first.
- Don't believe "free on the 15th of every month" rumours. The real free window is the winter promotion, and you still have to reserve.
- Don't underestimate the weather. Winter days in Lhasa can reach 10 to 15°C in the sun, but nights are freezing and the wind at the lakes is brutal.

WHAT TO PACK

- A windproof layer, hat and gloves
- Strong sunscreen, sunglasses and lip balm (the UV is serious)
- Flat, grippy shoes for the Potala steps
- Modest clothing for temples: no shorts or bare shoulders
- Your passport, for every booking and checkpoint

Updated December 2026. Policies and hours change, so confirm with the official notice for each site before you travel.
`
  },
  {
    id: 'post-026',
    slug: 'autumn-after-golden-week-china-2026',
    category: 'lifehacks',
    date: '7 October 2026',
    tag: 'lifehacks',
    title: '🍂 Missed Golden Week? Late October Is Actually Better',
    body: `🇨🇳 Kat's Hacks — Golden Week is over. The crowds have gone home, the sky is clear, and this is quietly one of the best times of the year to be in China. If you missed the holiday, you didn't miss much.

WHY LATE OCTOBER TO NOVEMBER IS GREAT

- Domestic flights and hotels in popular cities usually drop back sharply once the holiday ends.
- Most of the country is dry, cool and comfortable for walking all day.
- Train tickets are easy to get again, and big sights are back to normal queues.

WHERE TO GO RIGHT NOW

Beijing — Clear blue skies and autumn colour. Fragrant Hills Park turns red in late October to early November. Layer up for chilly mornings and evenings.

Shanghai — Hairy crab season runs through the autumn. The weather is mild and perfect for walking the Bund and old streets.

Sichuan and Chengdu — Pandas are more active in cooler weather. Mountain areas like Jiuzhaigou show their autumn colours around mid to late October, so go soon.

Yunnan (Kunming, Dali, Lijiang) — Dry season, sunny days, almost no rain. Cold nights in the mountains, so bring a jacket.

Guilin and Yangshuo — Osmanthus flowers bloom through early autumn and the heat has finally lifted, which is perfect for the river and the karst hills.

Xi'an — Cool and dry, and the ginkgo trees turn gold in November. Good weather for cycling the city wall.

Sanya (Hainan) — Beach season starts to open up as the rest of the country cools.

Planning something else? Our Cities page has difficulty ratings and best-for tags for all 17 cities.

WHAT NOT TO DO

- Don't pack for summer. Northern China can fall to around 0°C at night by November.
- Don't assume the south is warm all the way through. Guilin and Chengdu get cool and damp in late November.
- Don't forget the weekends. Chinese people still travel on weekends, so book popular sights ahead.
- Don't leave your phone setup until you land. Get your eSIM, payments and VPN sorted before the flight.

THE QUICK VERSION

If you have flexible dates, aim for the weeks right after Golden Week. You get the same China with fewer crowds, lower prices and better weather. If you are planning this window, tell me where you are heading and I'll tell you what to pack.
`
  },
  {
    id: 'post-025',
    slug: 'golden-week-2027-survival-guide',
    category: 'lifehacks',
    date: '30 Sep 2026',
    tag: 'lifehacks',
    title: '📅 Golden Week 2027: What It Is and How Not to Get Crushed by It',
    body: `🇨🇳 Kat's Hacks — Every China guide says "avoid Golden Week." Almost none explain what that actually means. Here's the real version, so you can plan 2027 properly.

WHAT GOLDEN WEEK ACTUALLY IS

China has seven public holidays. Three of them are long enough that the whole country travels at the same time: Spring Festival (Chinese New Year), Labour Day (around 1 May) and National Day (from 1 October). National Day is the one most people mean by "Golden Week."

The problem isn't the length. It's that everyone is off in the same window, so train seats, flights and hotel rooms run out at the same moment. Attractions stay open. You are not locked out. You are just fighting for space and paying peak prices.

2027 WINDOWS TO PLAN AROUND

Spring Festival — Chinese New Year is 6 February 2027. Crowd level: extreme. The biggest movement of people on earth.
Labour Day — around 1 to 5 May. Crowd level: extreme.
National Day — starts 1 October, usually a full week. Crowd level: extreme.
The small ones — New Year's Day, Qingming (early April), Dragon Boat (June), Mid-Autumn (mid-September). Crowd level: moderate.

China usually confirms the official calendar for the next year in November, including the weekend swaps that stretch or shift the break. Treat these dates as a guide and check the confirmed ones before you book anything.

WHAT IT ACTUALLY COSTS YOU

- Hotels in tourist cities are often two to three times the normal price.
- High-speed rail tickets go on sale about 15 days ahead. The first and last days of a holiday sell out within minutes. Foreigners can book with a passport on Trip.com or 12306.
- Popular museums and sights use timed, passport-based reservations. Slots vanish as fast as train seats.
- Domestic flights spike in the same way.

THE FIVE THINGS THAT GO WRONG AT FAMOUS SITES

1. Getting separated. Huge sites, many entrances, thick crowds. Agree a meeting point at every site and screenshot it.
2. Falls on the Great Wall. The steps are uneven and steep. Slow down, especially in wind or rain, and don't lean over railings for photos.
3. Crowd crush. It happens at entrances, stairways and photo spots. Keep to the side, don't stop in the middle of a walkway, and if the flow suddenly speeds up, plant your feet.
4. Exhaustion. 15,000 to 20,000 steps a day is normal at big sites. Split the day in two, drink often, carry blister plasters.
5. Theft. Phone in a zipped front pocket, backpack on your front, passport kept separate from your photocopy.

WHAT NOT TO DO

- Don't book the first or last day of the holiday. Those are the worst days for trains and roads.
- Don't follow influencers to unofficial "hidden" viewpoints. No rescue, no safety management, no signal.
- Don't arrive at a major site at noon. Be there at opening, rest in the afternoon, go back out late.
- Don't rely on one payment method. Set up Alipay or WeChat Pay before you land and keep a backup card.

MY PLAYBOOK IF YOU CAN'T AVOID IT

Shift your dates if you can. The week before or after is dramatically calmer: about five days either side for National Day, ten for Spring Festival.

Book the day tickets open, both directions at once.

Swap the famous site for its less-famous twin. Almost every big attraction has one. Ask me and I'll tell you which.

Save the numbers: 110 police, 120 ambulance, 119 fire.

THE HONEST BOTTOM LINE

Golden Week isn't a trap. It's a date. If you can be flexible, go in the shoulder weeks and you get the best version of China. If those are your only dates, don't cancel. Book early, start early, and plan around the crowds instead of fighting them.

Not sure whether your dates hit a Chinese holiday? Send me your itinerary before you book and I'll check it for you.
`
  },
  {
    id: 'post-024',
    slug: 'shared-power-bank-rental-china',
    category: 'lifehacks',
    date: '24 Sep 2026',
    tag: 'tip',
    title: '🪫 Forgot Your Power Bank? How to Rent One in China in 60 Seconds',
    body: `Forgot yours, or drained it before the flight even landed? Don't buy one — rent one. Shared power bank cabinets are everywhere in China: shopping malls, restaurants, metro stations, convenience stores. The main operator is Meituan, and renting takes about a minute.
    HOW TO RENT
    
    Open the Meituan app and tap "Power Bank", or in WeChat search for the 美团充电宝 mini program.
    
    Tap "Nearby stores" to see a map of cabinets with free slots.
    
    Tap "Scan to charge" and point your camera at the QR code on the cabinet — or just use Meituan's own scanner on the code.
    
    Agree to the terms, allow location access, and pick either deposit-free rental or pay with WeChat Pay / Alipay.
    
    The slot pops open. Take the bank and plug in your own cable.
    You can skip the app entirely too: walk up to any cabinet, open Meituan or WeChat, scan the QR code on it, confirm the free-rental coupon if one shows up, and the bank comes out by itself.
    
    HOW TO RETURN IT
    You do NOT have to go back to the same cabinet. Open the map in the mini program, find any cabinet of the same brand with a free slot, and push the bank in the direction shown on screen. Payment settles automatically.

WHAT IT COSTS

First 5 minutes: free
Then roughly 1.5 RMB per 30 minutes
Deposit: usually 99 RMB — but with a WeChat Pay score of about 550 or higher you can rent deposit-free
Daily cap: usually around 40 RMB, so you will never get an unlimited bill

Prices run slightly higher in first-tier cities.

ALSO WORTH KNOWING

Coffee shops, shopping malls and high-speed rail stations often have USB ports built right into the seating. And hotel front desks usually keep spare adapters and chargers that guests can borrow — just ask.`
  },
 {
    id: 'post-023',
    slug: 'power-bank-china-flight-rules',
    category: 'lifehacks',
    date: '24 Sep 2026',
    tag: 'tip',
    title: '🔋 Can I Take My Power Bank on a Chinese Flight? Check Watt-Hours, Not mAh',
    body: `You have probably heard this: "if it has the CCC mark and it is under 20,000 mAh, it is fine." That is not always true — and getting it wrong means watching your power bank go into a confiscation bin at security.

Chinese aviation security does not check milliamp-hours. It checks watt-hours (Wh).

THE THREE BANDS

Below 100 Wh   — ✅ Allowed. Straight through, no approval needed.
100 to 160 Wh  — ⚠️ Needs airline approval. Ask at the check-in counter BEFORE security. Without the permit you can be sent back.
Above 160 Wh   — ❌ Banned entirely. Confiscated or refused.

WHY 20,000 mAh CAN STILL BE TOO BIG

mAh alone does not tell you the energy — you need the voltage too.

Wh = (mAh ÷ 1000) × Voltage

At 3.7V (the usual cell voltage), 20,000 mAh = 74 Wh, safely in the green zone.

But plenty of newer fast-charge and laptop-rated banks run at 5.1V. The same 20,000 mAh at 5.1V = 102 Wh — that crosses into the yellow zone and needs a permit.

So the "under 20,000 mAh" rule of thumb quietly fails on exactly the power banks people are most likely to own.

HOW TO CHECK YOURS

Look at the label on the back. Most decent units print the Wh value directly — use that number first, do not calculate. If Wh is not printed, use the formula with the voltage shown on the label.

One more thing people miss: the label has to be legible. Even a power bank well under the limit can be refused if the printing is faded, blurry or missing. Check yours before you leave home.

BEFORE YOU FLY

Carry power banks in hand luggage only — they are banned from checked bags.

If yours is large or fast-charge, ask at check-in: "Does this one need a permit?" Sorting it out at the counter takes a minute; being turned back at the security line can cost you the flight.

On board, keep it switched off, do not bury it under thick bedding, and do not use it while it is charging.

WHAT ABOUT THE CCC MARK?

CCC (China Compulsory Certification) means the product meets Chinese safety standards for sale in China. It does NOT override the Wh limit. A certified 180 Wh bank is still banned; an uncertified 50 Wh one may still get questioned.

Two things decide whether you board: the Wh number, and a readable label.`
  },
 {
    id: 'post-022',
    slug: 'china-plug-adapter-voltage-guide',
    category: 'lifehacks',
    date: '16 Sep 2026',
    tag: 'tip',
    title: '🔌 Do I Need a Plug Adapter for China? Voltage, Sockets and What to Buy',
    body: `China runs on 220V / 50Hz — not the 110V you get in the US or Japan. Before you pack, flip over your phone charger and read the tiny print: if it says "100-240V" you are fine with just a cheap plug adapter. If it says a single voltage like "110V", you need a converter, or the device may fry.

Most phone and laptop chargers are dual-voltage these days, so for most travellers the answer is simple: bring a universal adapter, skip the converter.

THE THREE PLUG SHAPES YOU WILL MEET

Type A — two flat pins — phone chargers and small devices
Type C — two round pins (same as Europe) — laptop and camera chargers
Type I — three flat pins (same as Australia) — air conditioners and high-power appliances

Good news: Chinese wall sockets are usually combo units that swallow both two-pin and three-pin plugs in one faceplate, so you rarely get caught out.

WHAT TO BUY

Get a universal adapter that switches between US, EU, UK and Australian pin types, and accepts both 2-pin and 3-pin plugs so it fits China's new national-standard sockets.

Choose one that sits firmly. Cheap loose adapters wobble out of the socket mid-charge and are genuinely annoying. Budget 15 to 50 RMB if you buy inside China.

Bringing several devices? Pack one adapter plus a small Chinese power strip, then charge everything off a single wall socket.

FORGOT ONE?

No need to panic-buy at the airport. Large supermarkets stock adapters, and online shops deliver fast — search 万能转换插头 ("universal travel adapter") on JD, Taobao, Pinduoduo or Meituan. On Meituan or Ele.me it can arrive in about 30 minutes.

THE ONE REAL TRAP

Hair dryers and curling irons. Many US and Japanese models are single-voltage AND high-wattage. Either bring a transformer rated for the wattage, or just buy a cheap one in China.

WHERE TO CHARGE WHEN YOU ARE OUT

Coffee shops, shopping malls and high-speed rail stations often have USB ports or shared power banks you rent by scanning a code. Hotel front desks usually keep spare adapters and chargers guests can borrow.

PS — if you grew up in Hong Kong, Singapore or Malaysia, you already use the British BS1363 plug, which electrical engineers rate as one of the safest domestic plugs in the world: a fuse inside every plug, child-proof shutters, and insulated pins. The one known downside is how much it hurts if you step on it barefoot in the dark. Reportedly worse than Lego.`
  },
  {
    id: 'post-021',
    slug: 'how-to-claim-your-vat-back-in-china',
    category: 'qa',
    date: '8 Sep 2026',
    tag: 'tip',
    title: 'China Tax Refund Guide 2026: How to Get Your VAT Back When Shopping in China',
    body: `You've heard about tax-free shopping in Europe. But did you know China has its own departure tax refund system — and it just got a massive upgrade in 2026?
    
    If you're planning to shop in China (and trust me, you will — the electronics, the tea, the silk, the smart gadgets), you can get 8-11% of your purchase price back as a VAT refund when you leave the country. Here's everything you need to know.
    

    Who Qualifies for China's Tax Refund?

    You're eligible if you meet ALL of these conditions:
    1.You're a "overseas traveler" — meaning a foreign citizen or a resident of Hong Kong, Macao, or Taiwan who has stayed in mainland China for no more than 183 consecutive days
    2.You shop at a designated tax refund store — look for the "TaxFree" (离境退税) sign
    3.You spend at least 200 RMB at the same store on the same day (that's about $28 USD — very achievable)
    4.The goods are unused — you haven't opened or consumed them yet
    5.You leave within 90 days of purchase (for standard refund) or 28 days (for instant refund)
    6.You carry the goods out yourself — in your hand luggage or checked baggage
    7.You depart from a designated tax refund port (more on this below)
    


    What DOESN'T qualify for refund?
    - Items on China's prohibited/restricted export list
    - Goods that are already VAT-exempt
    - Items specified by the Ministry of Finance as non-refundable
    - Consumables you've already used (opened snacks, used cosmetics, etc.)
    

    How Much Do You Get Back?
    China's VAT has two main rates, and the refund rate is slightly lower (the difference covers processing fees):
    If you bought electronics, smartphones, or watches, the product has a VAT rate of 13%, you get 11% back. And if you bought books, certain food items, agricultural products, the product has a VAT rate of 9%, you get 8% back.
    

    Refund formula:
    > Refund amount = Invoice amount (incl. VAT) × Refund rate − Processing fee
    Example: You buy a Huawei phone for 3,000 RMB at a tax refund store.
    - Refund = 3,000 × 11% − fee ≈ ~320 RMB back (about $45 USD)

    Minimum spend: 200 RMB at one store on one day
    Cash refund limit: Up to 20,000 RMB in cash; above 20,000 RMB is paid by bank transfer
    Currency: All refunds are in Chinese Yuan (RMB)
    
    Two Ways to Claim: Standard vs Instant
    China offers two refund modes. Here's the difference:

    Mode 1: Standard Departure Refund (离境退税) - You shop at a tax refund store, get your refund paperwork, and claim the refund at the airport/port when you leave China.
    Process:
    1. Shop at a store with the "TaxFree" sign
    2. Ask for the *Departure Tax Refund Application Form (境外旅客购物离境退税申请单) and the sales invoice
    3. Keep your goods unused and in original packaging
    4. At departure: Go to customs at the airport/port, show your goods + form + invoice + passport
    5. Customs stamps your form
    6. Go to the refund agency counter (inside the restricted departure area) with your stamped form
    7. Receive your refund in cash (RMB) or bank transfer
    
    Mode 2: Instant Refund (即买即退) (RECOMMENDED) - You get your refund money right at the store when you buy, not at the airport. This is the game-changer.
    Process:
    1. Shop at a store offering "即买即退" (instant refund) service
    2. Present your passport and a credit card for pre-authorization
    3. Sign the agreement — you promise to leave China within 28 days from a designated port
    4. Receive cash (RMB) on the spot — the refund amount is handed to you immediately
    5. Use the money right away for more shopping (this is the whole point — it stimulates spending)
    6. At departure: Show your goods + form + invoice + passport to customs for verification
    7. Customs confirms → refund agency releases the pre-authorization hold on your credit card
    
    What if you don't leave within 28 days? The refund agency charges the pre-authorized amount back to your credit card. So don't overstay — you'll lose the refund.
    
    
    What's New in 2026? (Major Updates)

    1. Nationwide Cross-Province Mutual Recognition (since September 1, 2026) : This is the biggest change. Previously, if you shopped in Beijing and wanted to leave from Guangzhou, you might have issues. Now, since September 1, 2026:
    > Shop anywhere → Claim instant refund anywhere → Depart from any designated port nationwide
    [Example]: Enter China in Beijing, shop in Shanghai, get instant refund in Shanghai, fly home from Guangzhou Baiyun Airport. All works seamlessly. No more needing to depart from the same city where you shopped.
    This was rolled out province-by-province through 2026:
    - April 2026: Fujian + Guangdong cross-province
    - May 2026: Guangdong + Guangxi + Hainan
    - July 2026: Hunan + Fujian + Guangdong + Guangxi + Hainan
    - September 1, 2026: NATIONWIDE!

    2. Paperless Mobile Processing: Scan a QR code once upon entry to register your identity. You get a personal "Departure Tax Refund Service Code" that works at any tax refund store and port across the country. No paper forms to carry around — everything is digital.
    Benefits:
    - One code works nationwide
    - Check your refund status on your phone anytime
    - Electronic receipts and invoices stored digitally
    - Faster customs processing
    
    3. Random Inspection for Small Amounts (since July 1, 2026)
    If your refund claim is under 10,000 RMB, customs no longer inspects every single item. Instead, they do random sampling — if you're not selected, you skip the inspection entirely. Just show your service code and you're through.
    For claims of 10,000 RMB or above, physical inspection of goods is still mandatory.

    4. Unified 28-Day Validity (since July 1, 2026)
    The instant refund departure window was previously inconsistent across provinces. Now it's unified to **28 days** from the date of purchase. You have 28 days to leave China after getting your instant refund.
    5. 8,000+ Instant Refund Stores Nationwide
    As of April 2026, over 8,000 stores across China offer instant refund service — more than double from a year ago. Major shopping districts in Beijing, Shanghai, Guangzhou, Shenzhen, Chengdu, Hangzhou, Xi'an, and Hainan all have extensive coverage.
    
    H1 2026 stats:
    - Refund claim count: +1,296% YoY (nearly 13x)
    - Refund sales amount: +935% YoY (nearly 10x)
    - Instant refund stores: 8,000+ (doubled in one year)
    
    Where Can You Depart with Tax Refund?

    Tax refund ports include airports, seaports, and land border crossings across China. Major ones include:
    Airports:Beijing (PEK Capital, PKX Daxing), Shanghai (PVG Pudong, SHA Hongqiao), Guangzhou Baiyun (CAN),Shenzhen Bao'an (SZX), Chengdu Tianfu (TFU) / Shuangliu (CTU), Hangzhou Xiaoshan (HGH), Xi'an Xianyang (XIY), Chongqing Jiangbei (CKG), Sanya Phoenix (SYX) / Haikou Meilan (HAK), Kunming Changshui (KMG), Xiamen Gaoqi (XMN), Tianjin Binhai (TSN), Qingdao Liuting (TAO), Dalian Zhoushuizi (DLC) and more
    Land border ports:
    - Shenzhen: Futian, Shenzhen Bay, Luohu, Wenjindu
    - Zhuhai: HZMB Port, Hengqin Port, Jiuzhou Port
    - Shanghai: Wusong Cruise Port, Shanghai Port International Cruise Terminal
    Cruise ports: Shanghai, Tianjin, Xiamen, Qingdao, Guangzhou, Shenzhen, Beihai, Haikou, Sanya` 
  },
  {
    id: 'post-020',
    slug: 'shigatse-border-permit-suspended',
    category: 'news',
    date: '31 August 2026',
    tag: 'news',
    title: '📰 Shigatse border permits suspended after Gyirong Port mudslide (Aug 2026)',
    body: `📰 China News — Shigatse (Xizang / Tibet) border permits suspended after the Gyirong Port mudslide
    
    Heads-up if you were planning to cross into the Tibet region overland from Nepal, or travel to the Shigatse border area: China's National Immigration Administration has suspended electronic border administration area permits for Shigatse City, Xizang (Tibet) Autonomous Region.
    
    What happened
    On 26 August 2026, a large mudslide hit the Nepalese side near Gyirong Port (吉隆口岸) — the main road crossing between Nepal and China's Tibet region. Roads and communications at the port are cut, and further landslides are still possible. Rescue and relief work is ongoing.
    
    What changed for travelers
     From 00:00 on 28 August 2026, new electronic border administration area permits listing Shigatse as the destination are no longer being issued.
      If you already hold a valid e-permit with Shigatse as your destination, authorities are asking you NOT to travel to that area for now.
      No restart date yet — issuance will resume "when conditions allow," announced separately.

      Do you need to worry?
      This specifically affects the border administration zone around Shigatse and the Nepal–China overland route — not regular entry into China, and not the standard Tibet Travel Permit (入藏函) you'd arrange through a registered Tibetan tour operator for Lhasa or Everest Base Camp.
      If you were planning the Kathmandu → Gyirong → Shigatse → Lhasa overland route, expect it to be disrupted for now. Build in flexibility, watch for the official reopening notice, and keep a flying-in alternative (Lhasa has flights from several Chinese cities) as backup.
      
      Official source: National Immigration Administration (Exit and Entry Administration of the PRC), Announcement No. 5 of 2026, issued 27 August 2026.
      
      Kat's note: my heart goes out to everyone affected by the Gyirong Port mudslide. This is just the practical travel update — please keep the people there in your thoughts. 🤍`
  },
  
  {
    id: 'post-019',
    slug: 'rolling-suitcases-vs-backpacks-china',
    category: 'qa',
    date: '24 August 2026',
    tag: 'tip',
    title: "❓ Why do Chinese travelers prefer rolling suitcases over backpacks? — Charlotte",
    body: `Char notices this the second her step into a Chinese train station — locals glide past with sleek hard-shell suitcases while foreign backpackers look like they're about to summit Everest.
    Here's why rolling luggage dominates in China:
    Infrastructure is suitcase-friendly
    Chinese cities are built for wheels. Airports, high-speed rail stations, and metro systems have smooth floors, elevators, and escalators everywhere. Sidewalks are generally paved and flat. Unlike cobblestone European streets or Southeast Asian dirt roads, you rarely need to carry your bag for long distances. A 28-inch suitcase rolls effortlessly from the Beijing South Station platform to your hotel.
    
    High-speed rail culture
    The vast majority of domestic travel in China happens by high-speed rail, not buses or vans. On a train, you have massive overhead racks and luggage areas at the ends of each carriage. A suitcase sits neatly in these spaces; a bulky backpack gets squashed and is harder to store neatly. Chinese travelers also tend to pack more (gifts, snacks, backup clothes), and a suitcase simply holds more volume.
    
    Security and cleanliness
    Hard-shell suitcases protect electronics and gifts better in crowded spaces. They're also easier to keep clean in dusty or rainy conditions — just wipe the shell. Backpacks absorb sweat, rain, and subway grime directly onto your back.
    
    That said — personal preference wins
    Plenty of Chinese people, especially younger travelers and outdoor enthusiasts, prefer backpacks. If you're doing a lot of walking within cities, hopping on and off metro lines, or traveling light, a backpack keeps your hands free and is more agile. For backpacker hostels, rural trekking, or motorcycle trips in Yunnan, a backpack is absolutely the better choice.
    
    Kat's honest take: For a typical China trip (flying into Beijing/Shanghai, taking high-speed rail between cities, staying in hotels), a rolling suitcase is genuinely more convenient. But if your style is more "wander around old town alleys all day," go with a backpack. There's no wrong answer — just know that you'll be in the minority as a backpacker, and that's totally fine.`
  },
  {
    id: 'post-018',
    slug: 'how-to-use-chopsticks-china',
    category: 'lifehacks',
    date: '17 August 2026',
    tag: 'tip',
    title: "🥢 How to use chopsticks in China (without embarrassing yourself)",
    body: `Chopsticks aren't just utensils in China — they're a daily ritual. Most locals have been using them since age three, so don't feel bad if you struggle at first. Here's how to get from fumbling to functional in one meal.
    
    Step 1: Hold the first chopstick like a pencil
    Rest it in the crook between your thumb and index finger, letting it sit naturally on your ring finger. This chopstick stays completely still — it's your anchor.
    
    Step 2: Move only the top chopstick
    Hold the second chopstick between your thumb, index, and middle fingers — like you're holding a pen ready to write. This is the only chopstick that moves. Open and close the tips by pivoting your index finger up and down.
    
    The common mistake? Trying to move both sticks. Lock the bottom one, move only the top.
    What NOT to do (seriously, locals will wince)
    - Don't stick chopsticks upright in your rice bowl — it resembles incense at a funeral and is considered extremely bad luck.
    - Don't wave them around while talking, point at people with them, or tap bowls to get service.
    - Don't pass food directly from your chopsticks to someone else's — this also has funeral associations.
    - If you need to set them down, rest them across your bowl or on the chopstick rest (筷子架). Never leave them sticking into food.
    
    Practice tip: Start with larger items — dumplings, tofu cubes, broccoli florets. Rice is actually the hardest because it's loose and slippery. Many Chinese people bring the bowl right up to their mouth and shovel — it's completely acceptable, not rude at all.
    If you really can't manage, asking for a fork (叉子, chāzi) is fine in tourist areas. But learning even basic chopsticks earns you genuine smiles and respect from locals. It's worth the 10 minutes of awkwardness.`
  },
  {
    id: 'post-017',
    slug: 'china-public-transport-card',
    category: 'qa',
    date: '10 August 2026',
    tag: 'tip',
    title: "❓ Is there a 7-day or 10-day transport card like Melbourne's Myki? — Crystal",
    body: `Not really. China doesn't have one nationwide public transport card that works across every city.
    Instead, public transport is usually city-based. Shanghai, Beijing, Guangzhou, etc. each have their own transport systems and payment options.
    For a short trip, you can usually:
    (1) Pay for metro rides with Alipay or the city's transport mini-program, or you can buy a single-ride ticket at the metro station, there's a metro guide on the website.
    (2) Use a local transport card if you're staying longer or taking public transport frequently (but if you're only visiting for a few days, don't worry about buying a physical transport card before you arrive. Set up Alipay first — it's usually much more convenient for visitors).`
  },
  // ── August 2026 ───────────────────────────────────────────
  {
    id: 'post-016',
    slug: 'wechat-pay-international-cards',
    category: 'news',
    date: '3 August 2026',
    tag: 'news',
    title: '📱 WeChat Pay expands international card support — now covers 80% of foreign visitors',
    body: `Not really. China doesn't have one nationwide public transport card that works across every city. Instead, public transport is usually city-based. Shanghai, Beijing, Guangzhou, etc. each have their own transport systems and payment options.
    For a short trip, you can usually: 1. Pay for metro rides with Alipay or the city's transport mini-program. 2.Buy a single-ride ticket at the metro station, there is a <a href="../metro-guide" style="color:var(--gold)">guide</a>. or 3.Use a local transport card if you're staying longer or taking public transport frequently.(but if you're only visiting for a few days, don't worry about buying a physical transport card before you arrive. Set up <a href="../alipay" style="color:var(--gold)">Alipay</a> first — it's usually much more convenient for visitors!)`
  },
  {
    id: 'post-015',
    slug: 'booking-com-hotels-china',
    category: 'qa',
    date: '1 August 2026',
    tag: 'tip',
    title: '❓ Can I book hotels on Booking.com in China? — Tom',
    body: `Not reliably. Booking.com and Agoda technically list Chinese hotels, but many smaller properties only appear on Chinese platforms like Trip.com (formerly Ctrip), Meituan, or Fliggy. The best strategy: use Trip.com — it has a full English interface, accepts foreign cards, and lists both international chains AND local boutique hotels. If you're looking for something really unique (like a courtyard hotel in a Beijing hutong), Trip.com will have options that Booking.com won't show you.`
  },
  {
    id: 'post-014',
    slug: 'stay-cool-china-summer-heat',
    category: 'lifehacks',
    date: '20 July 2026',
    tag: 'tip',
    title: '🧊 How to stay cool in China\'s August heat without spending a cent',
    body: `August is brutal. But there are secret ways to stay cool for free: (1) Big shopping malls blast AC all day and have plenty of seating — MixC and Joy City chains are everywhere. (2) Most museums are heavily air-conditioned and entry is often free or under ¥30. (3) Public libraries are another hidden gem — quiet, freezing cold, and free WiFi. (4) Starbucks in China has AC and you can sit for hours without buying a second drink. Just don't plan outdoor sightseeing between 11am and 3pm and you'll survive.`
  },

  // ── July 2026 ─────────────────────────────────────────────
  {
    id: 'post-013',
    slug: 'germany-visa-free-china',
    category: 'news',
    date: '13 July 2026',
    tag: 'visa',
    title: '🇩🇪 Germany: visa-free entry to China is up to 30 days',
    body: `German passport holders can enter China visa-free for up to 30 days for tourism, business, visiting family or friends, exchange visits, or transit. On 1 December 2026, China extended this policy for Germany and 48 other countries until 31 December 2028.

Before you book, check the full list on our Visa page. Stays longer than 30 days, or trips that do not fit those purposes, need a visa before you travel.

Updated December 2026.`
  },
  {
    id: 'post-012',
    slug: 'vpn-china-instagram-whatsapp',
    category: 'qa',
    date: '9 July 2026',
    tag: 'tip',
    title: '❓ Do I need a VPN to access Instagram and WhatsApp? — Sophie',
    body: `Yes — Instagram, WhatsApp, Facebook, Google, and most Western social media are blocked in China without a VPN. You MUST download and configure your VPN BEFORE you arrive, because VPN provider websites are also blocked inside China. I recommend ExpressVPN or Astrill — they've been the most reliable for my friends. Set it up at home, test it, and don't turn your phone's VPN off once you land. One more thing: don't post about your VPN on Chinese social media; just use it quietly.`
  },
  {
    id: 'post-011',
    slug: 'china-metro-apps-english',
    category: 'lifehacks',
    date: '29 June 2026',
    tag: 'tip',
    title: '🚇 Chinese metro apps now support English — here are the 15 cities',
    body: `Good news for anyone who's ever stared at a Chinese subway map with no clue where to go. As of mid-2026, metro apps for 15 major cities now have a full English toggle: Beijing, Shanghai, Guangzhou, Shenzhen, Chengdu, Hangzhou, Xi'an, Nanjing, Wuhan, Chongqing, Suzhou, Qingdao, Changsha, Kunming, and Xiamen. Download the city's official metro app before you arrive — they're on both the App Store and local Android stores (but not Google Play, since it's blocked). The apps show routes, transfer times, and last-train schedules in English.`
  },

  // ── ORIGINAL POSTS (June–March 2026) ─────────────────────
  {
    id: 'post-001',
    slug: 'china-summer-packing-list',
    category: 'lifehacks',
    date: 'June 2026',
    tag: 'tip',
    title: '☀️ Summer in China — what to pack for June–August',
    body: `It gets HOT. Beijing and Shanghai regularly hit 35°C+ in summer. My honest packing list: light cotton clothes for nights, a small portable fan (or you can buy one in China :p), sunscreen, and a pair of walking shoes. Try to avoid being outside between 12pm and 3pm. The good news? Everything indoors is air-conditioned — sometimes aggressively so. Bring a light layer for museums and the metro.
    
    REGIONAL DIFFERENCES
    The south is humid, so light, breathable clothes dry faster and feel cooler. The north is drier, so the same light layers work, but bring lip balm and drink more water.
    
    RAIN AND TYPHOON SEASON
    Summer is also the rainy season, with sudden downpours and, in coastal areas, typhoons. Pack a small foldable umbrella or a light rain jacket, and keep electronics in a waterproof pouch.
    
    WHAT NOT TO PACK
    Leave heavy layers at home. Do not bring too many shoes: one comfortable pair of walking shoes, plus sandals if you like them, is enough for most trips.
    
    PACK IN YOUR DAY BAG
    Water, sunscreen, your portable fan, a light layer for air-conditioned rooms, tissues, and a power bank for your phone.
    
    - Kat`
  },
  {
    id: 'post-002',
    slug: 'foreigner-friendly-alipay',
    category: 'lifehacks',
    date: '2 May 2026',
    tag: 'tip',
    title: '💳 Check out the foreigner-friendly Alipay',
    body: `Big update — Alipay now lets you link a foreign Visa or Mastercard directly, without needing a Chinese bank account as an intermediate step. Download the International version, go to Settings → Bank Cards, and you're done in about 5 minutes. Do this before you land — it makes everything so much easier from day one.`
  },
  {
    id: 'post-003',
    slug: 'why-china-restaurants-serve-hot-water',
    category: 'lifehacks',
    date: '9 May 2026',
    tag: 'tip',
    title: '🚰 Why restaurants give you hot water — and why it\'s actually great',
    body: `You'll notice that most Chinese restaurants serve hot or warm water instead of cold. This comes from traditional Chinese medicine — hot water is believed to aid digestion and balance the body. Don't ask for ice; embrace it. Bonus: hot water is free everywhere, even on trains. Bring a small thermos and you'll never pay for drinks again.`
  },
  {
    id: 'post-004',
    slug: 'china-toilet-culture-squat-toilets',
    category: 'lifehacks',
    date: '13 May 2026',
    tag: 'tip',
    title: '🚽 toilet culture',
    body: `There are many traditional squat toilets in China. Practice your Asian squat at home! You will need to straddle the pan with one foot on each side and squat down. And dont forget to bring some tissues with you!🧻`
  },

  // ── Q&A ───────────────────────────────────────────────────
  {
    id: 'post-005',
    slug: 'why-no-ice-water-china-restaurants',
    category: 'qa',
    date: '18 May 2026',
    tag: 'tip',
    title: '❓ Why don\'t restaurants serve ice water?--Amma',
    body: `This is one of the most asked questions from first-timers! In traditional Chinese culture, cold drinks — especially ice water — are considered bad for digestion and the body's "气qi" (energy balance). Most locals drink warm or hot water year-round. You can ask for cold water (冷水, lěng shuǐ) and most modern restaurants will accommodate you, but don't be surprised if it arrives at room temperature.`
  },
  {
    id: 'post-006',
    slug: 'google-maps-alternative-china',
    category: 'qa',
    date: '29 May 2026',
    tag: 'tip',
    title: '❓ Can I use Google Maps in China?-- Nick',
    body: `No — Google is blocked in China. Use these instead: Amap (高德地图, Gaode) for navigation — it's what locals use and it's excellent. Baidu Maps works too but is entirely in Chinese. Apple Maps actually works reasonably well in China since Apple uses local data. Download Amap before you arrive. For transit specifically, the Metro app for each city (Beijing Metro, Shanghai Metro) is very accurate.`
  },
  {
    id: 'post-007',
    slug: 'is-tap-water-safe-in-china',
    category: 'qa',
    date: '3 June 2026',
    tag: 'tip',
    title: '❓ Is it safe to drink tap water in China?--Lily',
    body: `No — tap water in China is not safe to drink directly. Always drink bottled water or water that has been boiled. The good news: bottled water is extremely cheap (¥1–2 for 500ml everywhere), and hotels always provide hot water flasks or kettles. Hot water from thermoses at restaurants and on trains has been boiled and is safe. Never use tap water to brush your teeth without boiling it first.`
  },

  // ── NEWS ───────────────────────────────────────────────
  {
    id: 'post-008',
    slug: 'australia-china-visa-transit',
    category: 'news',
    date: '8 June 2026',
    tag: 'visa',
    title: '🇦🇺 Australian travelers still need a visa — but transit is available',
    body: `Just a reminder for my lovely Australian friends: you still need to apply for a tourist (L) visa before entering China. Processing takes 4–7 business days, so don't leave it until the last minute. That said, if you're transiting through Shanghai, Beijing, or Guangzhou with an onward ticket to a third country, you can enter visa-free for up to 144 hours. Check the Get Ready section above for more details.`
  },
  {
    id: 'post-009',
    slug: 'china-parks-drinking-water-fountains',
    category: 'lifehacks',
    date: '15 June 2026',
    tag: 'tip',
    title: '💧 Some parks now provide drinking fountains 直饮水',
    body: `Good news for budget travelers! Several major parks in Beijing, Shanghai and Chengdu have installed 直饮水 (zhí yǐn shuǐ) — direct drinking water fountains with purified water. Look for the blue tap icons on park maps. This is part of a citywide initiative to reduce plastic waste. Bring a reusable bottle — it saves money and the environment.`
  },
  {
    id: 'post-010',
    slug: 'high-speed-rail-foreign-cards-china',
    category: 'news',
    date: '22 June 2026',
    tag: 'news',
    title: '🚄 High-speed rail now accepts foreign bank cards at ticket machines',
    body: `Major update for independent travelers: as of early 2026, most high-speed rail ticket machines at major stations now accept foreign Visa and Mastercard. Previously you needed a Chinese ID card or UnionPay card. You'll still need your passport. Recommended: book on the Trip.com app instead — you can reserve seats in advance, choose your carriage, and collect at the machine with your passport.`
  }

  // ── END OF POSTS ──────────────────────────────────────────
];

// ── TAG STYLES ────────────────────────────────────────────────
const TAG_STYLES = {
  tip:  { label: "KAT'S TIP",   bg: 'var(--gold-soft)',  color: 'var(--gold)',       border: 'var(--gold-border)' },
  visa: { label: 'VISA UPDATE', bg: 'var(--red-soft)',   color: 'var(--accent)',     border: 'var(--red-border)'  },
  news: { label: 'CHINA NEWS',  bg: 'var(--surface2)',   color: 'var(--text-muted)', border: 'var(--border)'      }
};

// ── FIREBASE CONFIG ────────────────────────────────────────
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyDzooV1gIT4l7qvPx8hlMsjCV74ptpHZcE",
  authDomain: "readychinawithme.firebaseapp.com",
  databaseURL: "https://readychinawithme-default-rtdb.asia-southeast1.firebasedatabase.app/",
  projectId: "readychinawithme",
  storageBucket: "readychinawithme.firebasestorage.app",
  messagingSenderId: "208317204929",
  appId: "1:208317204929:web:aedfee479a2d7f81c80740"
};

// ── PAGE DETECTION ─────────────────────────────────────────
// true on community.html (full page), false on index.html (preview)
const _isCommunityPage = window.location.pathname.toLowerCase().includes('community');

// ── STATE ─────────────────────────────────────────────────────
let _commTab      = 'lifehacks';
let _commQuery    = '';
let _commReacts   = {};
let _userVotes    = {};
let _firebaseReady= false;

const LS_VOTES_KEY = 'rc-community-votes';
const LS_COUNTS_KEY= 'rc-community-counts';
const REACT_TYPES  = ['helpful','nope','confused'];

// ── HELPERS ───────────────────────────────────────────────────
function _getReacts(id) {
  if (!_commReacts[id]) _commReacts[id] = { helpful: 0, nope: 0, confused: 0 };
  return _commReacts[id];
}

function _loadLocalState() {
  try { _userVotes = JSON.parse(localStorage.getItem(LS_VOTES_KEY)) || {}; } catch (e) { _userVotes = {}; }
  try { _commReacts = JSON.parse(localStorage.getItem(LS_COUNTS_KEY)) || {}; } catch (e) { _commReacts = {}; }
}

function _saveLocalVotes() {
  try { localStorage.setItem(LS_VOTES_KEY, JSON.stringify(_userVotes)); } catch (e) {}
}

function _saveLocalCounts() {
  if (_firebaseReady) return;
  try { localStorage.setItem(LS_COUNTS_KEY, JSON.stringify(_commReacts)); } catch (e) {}
}

function _getUserVote(id) { return _userVotes[id] || null; }

function _setUserVote(id, type) {
  if (type) _userVotes[id] = type; else delete _userVotes[id];
  _saveLocalVotes();
}

// ── FIREBASE ──────────────────────────────────────────────────
function _initFirebase() {
  if (typeof firebase === 'undefined') return false;
  if (!FIREBASE_CONFIG.apiKey) return false;
  try { firebase.initializeApp(FIREBASE_CONFIG); _firebaseReady = true; }
  catch (e) { console.warn('Firebase init failed:', e); _firebaseReady = false; }
  return _firebaseReady;
}

function _watchPostReacts(id) {
  if (!_firebaseReady) return;
  firebase.database().ref('reactions/' + id).on('value', snapshot => {
    const data = snapshot.val() || { helpful: 0, nope: 0, confused: 0 };
    REACT_TYPES.forEach(t => { if (typeof data[t] !== 'number') data[t] = 0; });
    _commReacts[id] = data;
    _updateReactUI(id);
  });
}

function _commitReactDelta(id, type, delta) {
  if (!_firebaseReady) return;
  const ref = firebase.database().ref('reactions/' + id + '/' + type);
  ref.transaction(current => { const val = (current || 0) + delta; return val < 0 ? 0 : val; });
}

// ── SEARCH ────────────────────────────────────────────────────
function commSearch(query) {
  _commQuery = query.trim().toLowerCase();
  _commRenderCards();
}

// ── TAB SWITCH ────────────────────────────────────────────────
function commShowTab(tab) {
  _commTab   = tab;
  _commQuery = '';
  const searchEl = document.getElementById('comm-search');
  if (searchEl) searchEl.value = '';

  document.querySelectorAll('.comm-tab').forEach(t => {
    t.classList.toggle('active', t.dataset.tab === tab);
  });

  _commRenderCards();
}

// ── RENDER CARDS ──────────────────────────────────────────────
// limit=0 means show all. On homepage limit=3.
function _commRenderCards(limit) {
  const list = document.getElementById('comm-card-list');
  if (!list) return;

  // Default limit: 3 on homepage (preview mode), 0 (all) on community page
  if (limit === undefined) limit = _isCommunityPage ? 0 : 3;

  let filtered;
  if (_commQuery.length > 0) {
    filtered = POSTS.filter(p =>
      p.title.toLowerCase().includes(_commQuery) ||
      p.body.toLowerCase().includes(_commQuery)
    );
  } else {
    filtered = POSTS.filter(p => p.category === _commTab);
  }

  // Only slice if limit > 0 (i.e. homepage preview mode)
  const displayed = limit > 0 ? filtered.slice(0, limit) : filtered;

  if (filtered.length === 0) {
    list.innerHTML = `<div class="comm-empty">No posts found for "<strong>${_commQuery}</strong>" — try a different word.</div>`;
    return;
  }

  const showCategory = _commQuery.length > 0;
  const catLabels    = { lifehacks: 'Kat\'s Hacks', qa: 'Q&A', news: 'News' };

  list.innerHTML = displayed.map(post => {
    const t   = TAG_STYLES[post.tag] || TAG_STYLES.news;
    const r   = _getReacts(post.id);
    const vote= _getUserVote(post.id);
    const cat = showCategory
      ? `<span class="comm-cat-label">${catLabels[post.category]}</span>` : '';

    return `
      <div class="news-card comm-card">
        <a class="comm-card-link" href="community/${post.slug}.html" aria-label="${post.title}"></a>
        <div class="news-meta">
          ${cat}
          <span class="news-date">${post.date}</span>
          <span class="news-tag" style="background:${t.bg};color:${t.color};border:1px solid ${t.border}">${t.label}</span>
        </div>
        <div class="news-headline">${post.title}</div>
        <div class="news-body comm-body-preview">${post.body}</div>
        <div class="comm-reactions">
          <button class="comm-react-btn ${vote === 'helpful' ? 'active' : ''}" id="rb-${post.id}-helpful" onclick="commReact('${post.id}','helpful')">
            👍 <span class="comm-react-label">Helpful</span>
            <span class="comm-react-count" id="r-${post.id}-helpful">${r.helpful || ''}</span>
          </button>
          <button class="comm-react-btn ${vote === 'nope' ? 'active' : ''}" id="rb-${post.id}-nope" onclick="commReact('${post.id}','nope')">
            👎 <span class="comm-react-label">Not Helpful</span>
            <span class="comm-react-count" id="r-${post.id}-nope">${r.nope || ''}</span>
          </button>
          <button class="comm-react-btn ${vote === 'confused' ? 'active' : ''}" id="rb-${post.id}-confused" onclick="commReact('${post.id}','confused')">
            ❓ <span class="comm-react-label">Confused</span>
            <span class="comm-react-count" id="r-${post.id}-confused">${r.confused || ''}</span>
          </button>
        </div>
      </div>`;
  }).join('');
}

// ── REACTIONS ─────────────────────────────────────────────────
function commReact(id, type) {
  const previousVote = _getUserVote(id);
  const r = _getReacts(id);

  if (previousVote === type) {
    r[type] = Math.max(0, (r[type] || 0) - 1);
    _setUserVote(id, null);
    if (_firebaseReady) _commitReactDelta(id, type, -1);
  } else {
    if (previousVote) {
      r[previousVote] = Math.max(0, (r[previousVote] || 0) - 1);
      if (_firebaseReady) _commitReactDelta(id, previousVote, -1);
    }
    r[type] = (r[type] || 0) + 1;
    _setUserVote(id, type);
    if (_firebaseReady) _commitReactDelta(id, type, +1);
  }

  _saveLocalCounts();
  _updateReactUI(id);
}

function _updateReactUI(id) {
  const r = _getReacts(id);
  const vote = _getUserVote(id);
  REACT_TYPES.forEach(type => {
    const countEl = document.getElementById(`r-${id}-${type}`);
    if (countEl) countEl.textContent = r[type] || '';
    const btnEl = document.getElementById(`rb-${id}-${type}`);
    if (btnEl) btnEl.classList.toggle('active', vote === type);
  });
}

// ── MAIN RENDER ───────────────────────────────────────────────
function loadCommunity() {
  // "Check All Posts" link — only on homepage (not community.html)
  const readMoreLink = _isCommunityPage ? '' : `
    <a href="community.html" class="comm-checkall-btn">Check All Posts &rarr;</a>`;

  const html = `
  <section class="section" id="community-section">
    <div class="section-eyebrow">Kat's Tips · 旅行小抄</div>
    <div class="comm-title-row">
      <h2 class="section-title">Become a China master</h2>
      ${readMoreLink}
    </div>
    <p class="section-sub">Kat's hacks, honest Q&As, and real updates from Kat — everything I wish someone had told my friends before they visited China.</p>

    <!-- Search -->
    <div class="comm-search-wrap">
      <span class="comm-search-icon">🔍</span>
      <input
        id="comm-search"
        class="comm-search-input"
        type="text"
        placeholder="Search across all topics… try 'water' or 'payment'"
        oninput="commSearch(this.value)"
      />
    </div>

    <!-- Tabs -->
    <div class="comm-tabs">
      <button class="comm-tab active" data-tab="lifehacks" onclick="commShowTab('lifehacks')">💡 Kat's Hacks</button>
      <button class="comm-tab"        data-tab="qa"        onclick="commShowTab('qa')">❓ Q&amp;A</button>
      <button class="comm-tab"        data-tab="news"   onclick="commShowTab('news')">📢 News</button>
    </div>

    <!-- Card list -->
    <div id="comm-card-list" class="comm-card-list"></div>

    <!-- Email capture — lead magnet -->
    <div class="community-coming" style="margin-top:32px">
      <div class="comm-icon">📋</div>
      <div class="comm-title">Get the China Ready Checklist — free PDF</div>
      <div class="comm-sub">The exact 10-step checklist I give every friend before they visit China — visa, payments, eSIM, transport, and the apps that actually work. Download it, print it, keep it in your pocket.</div>
      <form id="community-email-form" class="guide-email-form" action="https://formspree.io/f/mnjypvzn" method="POST"
        style="display:flex;flex-direction:column;align-items:center;gap:12px"
        onsubmit="handleCommunityForm(event)">
        <input type="hidden" name="guide" value="checklist-pdf">
        <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center">
          <input class="comm-input" type="email" name="email" placeholder="your@email.com" required/>
          <button class="comm-btn" type="submit">Send me the PDF 📥</button>
        </div>
        <p style="font-size:11px;color:var(--text-muted);margin:0">No spam — just the checklist, plus the occasional genuinely useful update.</p>
      </form>
      <div id="community-email-form-ok" style="display:none;font-size:13px;color:var(--gold);margin-top:12px">
        ✅ You're in — grab your download below!
      </div>
      <div style="margin-top:16px;font-size:12px;color:var(--text-muted)">
        Questions before you go? Message me directly: <a href="mailto:hello@readychinatravel.com" style="color:var(--accent)">hello@readychinatravel.com</a>
      </div>
    </div>
  </section>`;

  document.getElementById('community-container').innerHTML = html;
  _commRenderCards();
}

// ── FORM HANDLER ──────────────────────────────────────────────
function handleCommunityForm(e) {
  e.preventDefault();
  const form = e.target;
  fetch(form.action, {
    method: 'POST',
    body: new FormData(form),
    headers: { 'Accept': 'application/json' }
  }).then(r => {
    if (r.ok) {
      form.style.display = 'none';
      document.getElementById('community-email-form-ok').style.display = 'block';
    }
  });
}

// ── INITIALIZE ────────────────────────────────────────────────
_loadLocalState();
_initFirebase();
POSTS.forEach(p => {
  _getReacts(p.id);
  _watchPostReacts(p.id);
});
// Only build the full community feed (search/tabs/card list) on pages
// that actually have the #community-container element — index.html and
// community.html. Individual post pages (/community/<slug>.html) load
// this same file too, just for the reaction functions above — they
// don't have that container, so skip this part there.
if (document.getElementById('community-container')) {
  loadCommunity();
}

// If we arrived here via a "Things to Know" nav/search link from another
// page (e.g. ?tab=qa#community-section), select the right tab and scroll.
(function rcApplyTabFromURL() {
  const params = new URLSearchParams(window.location.search);
  const tab = params.get('tab');
  if (tab && ['lifehacks', 'qa', 'news'].includes(tab)) {
    commShowTab(tab);
    setTimeout(() => {
      const target = document.getElementById('community-section');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  }
})();
eekday
