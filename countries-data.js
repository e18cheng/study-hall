// Geography datasets: regions, territories, capitals, and map-shape fixups.
// Loaded before app.js; app.js builds the lookup tables from these at startup.

// ---------------------------------------------------------------------------
// Regions. Edit freely: "code Name|alias|alias; ..." (code = ISO 3166 numeric,
// as used by world-atlas). Aliases are extra accepted answers in typing mode.
// ---------------------------------------------------------------------------
const REGION_DEFS = [
  ['Americas', [
    ['na', 'North America', '124 Canada; 840 United States|usa|us|america|united states of america; 484 Mexico'],
    ['ca', 'Central America', '084 Belize; 320 Guatemala; 340 Honduras; 222 El Salvador; 558 Nicaragua; 188 Costa Rica; 591 Panama'],
    ['cb', 'Caribbean', '192 Cuba; 388 Jamaica; 332 Haiti; 214 Dominican Republic|dominican rep|dr; 044 Bahamas; 780 Trinidad and Tobago|trinidad; 052 Barbados; 662 Saint Lucia; 670 Saint Vincent and the Grenadines|saint vincent; 308 Grenada; 028 Antigua and Barbuda|antigua; 212 Dominica; 659 Saint Kitts and Nevis|saint kitts'],
    ['sa', 'South America', '032 Argentina; 068 Bolivia; 076 Brazil; 152 Chile; 170 Colombia; 218 Ecuador; 328 Guyana; 600 Paraguay; 604 Peru; 740 Suriname; 858 Uruguay; 862 Venezuela'],
  ]],
  ['Europe', [
    ['neu', 'Northern Europe', '352 Iceland; 578 Norway; 752 Sweden; 246 Finland; 208 Denmark; 233 Estonia; 428 Latvia; 440 Lithuania; 826 United Kingdom|uk|britain|great britain|england; 372 Ireland'],
    ['weu', 'Western Europe', '250 France; 056 Belgium; 528 Netherlands|holland; 442 Luxembourg; 276 Germany; 756 Switzerland; 040 Austria; 438 Liechtenstein; 492 Monaco'],
    ['seu', 'Southern Europe', '620 Portugal; 724 Spain; 020 Andorra; 380 Italy; 674 San Marino; 336 Vatican City|vatican|holy see; 470 Malta; 300 Greece; 196 Cyprus'],
    ['bal', 'Balkans', '705 Slovenia; 191 Croatia; 070 Bosnia and Herzegovina|bosnia; 688 Serbia; 499 Montenegro; XK Kosovo; 008 Albania; 807 North Macedonia|macedonia; 100 Bulgaria'],
    ['eeu', 'Eastern Europe', '616 Poland; 203 Czechia|czech republic; 703 Slovakia; 348 Hungary; 642 Romania; 498 Moldova; 804 Ukraine; 112 Belarus; 643 Russia'],
  ]],
  ['Asia', [
    ['me', 'Middle East', '792 Turkey|turkiye; 760 Syria; 422 Lebanon; 376 Israel; 275 Palestine; 400 Jordan; 368 Iraq; 364 Iran; 682 Saudi Arabia; 414 Kuwait; 048 Bahrain; 634 Qatar; 784 United Arab Emirates|uae; 512 Oman; 887 Yemen'],
    ['cas', 'Caucasus & Central Asia', '268 Georgia; 051 Armenia; 031 Azerbaijan; 398 Kazakhstan; 860 Uzbekistan; 795 Turkmenistan; 417 Kyrgyzstan; 762 Tajikistan'],
    ['sas', 'South Asia', '004 Afghanistan; 586 Pakistan; 356 India; 524 Nepal; 064 Bhutan; 050 Bangladesh; 144 Sri Lanka; 462 Maldives'],
    ['eas', 'East Asia', '156 China; 496 Mongolia; 408 North Korea; 410 South Korea; 392 Japan; 158 Taiwan'],
    ['sea', 'Southeast Asia', '104 Myanmar|burma; 764 Thailand; 418 Laos; 116 Cambodia; 704 Vietnam; 458 Malaysia; 702 Singapore; 360 Indonesia; 096 Brunei; 608 Philippines; 626 Timor-Leste|east timor'],
  ]],
  ['Africa', [
    ['naf', 'North Africa', '504 Morocco; 012 Algeria; 788 Tunisia; 434 Libya; 818 Egypt; 729 Sudan'],
    ['waf', 'West Africa', "478 Mauritania; 686 Senegal; 270 Gambia; 624 Guinea-Bissau; 324 Guinea; 694 Sierra Leone; 430 Liberia; 384 Côte d'Ivoire|ivory coast; 288 Ghana; 768 Togo; 204 Benin; 854 Burkina Faso; 466 Mali; 562 Niger; 566 Nigeria; 132 Cape Verde|cabo verde"],
    ['caf', 'Central Africa', '148 Chad; 140 Central African Republic|car; 120 Cameroon; 226 Equatorial Guinea; 266 Gabon; 178 Republic of the Congo|congo|republic of congo|congo brazzaville; 180 DR Congo|democratic republic of the congo|democratic republic of congo|drc|congo kinshasa; 678 São Tomé and Príncipe|sao tome; 024 Angola'],
    ['eaf', 'East Africa', '232 Eritrea; 231 Ethiopia; 262 Djibouti; 706 Somalia; 728 South Sudan; 404 Kenya; 800 Uganda; 646 Rwanda; 108 Burundi; 834 Tanzania; 690 Seychelles'],
    ['saf', 'Southern Africa', '894 Zambia; 454 Malawi; 508 Mozambique; 716 Zimbabwe; 072 Botswana; 516 Namibia; 710 South Africa; 426 Lesotho; 748 Eswatini|swaziland; 450 Madagascar; 480 Mauritius; 174 Comoros'],
  ]],
  ['Oceania', [
    ['aus', 'Australia & Melanesia', '036 Australia; 554 New Zealand; 598 Papua New Guinea|png; 090 Solomon Islands; 548 Vanuatu; 242 Fiji'],
    ['pac', 'Pacific Islands', '882 Samoa; 776 Tonga; 296 Kiribati; 798 Tuvalu; 520 Nauru; 584 Marshall Islands; 583 Micronesia; 585 Palau'],
  ]],
];

// Territories and dependencies, quizzed only when "Include territories" is on.
// Same format plus "^Sovereign" (shown as a hint, not needed when typing).
const TERR_DEFS = {
  na: '304 Greenland^Denmark; 060 Bermuda^UK; 666 Saint Pierre and Miquelon^France',
  cb: '630 Puerto Rico^USA; 850 U.S. Virgin Islands|us virgin islands|usvi^USA; 092 British Virgin Islands|bvi^UK; 136 Cayman Islands|caymans^UK; 796 Turks and Caicos Islands|turks and caicos^UK; 660 Anguilla^UK; 500 Montserrat^UK; 533 Aruba^Netherlands; 531 Curaçao^Netherlands; 534 Sint Maarten^Netherlands; BQ Caribbean Netherlands|bonaire|bes islands^Netherlands; 663 Saint Martin^France; 652 Saint Barthélemy|saint barts|saint barths^France; GP Guadeloupe^France; MQ Martinique^France',
  sa: 'GF French Guiana^France; 238 Falkland Islands|falklands|malvinas^UK; 239 South Georgia and the South Sandwich Islands|south georgia^UK',
  neu: '234 Faroe Islands|faroes|faeroe islands^Denmark; 248 Åland|aland islands^Finland; SJ Svalbard and Jan Mayen|svalbard^Norway; 833 Isle of Man^UK (Crown Dependency); 831 Guernsey^UK (Crown Dependency); 832 Jersey^UK (Crown Dependency)',
  eas: '344 Hong Kong^China (SAR); 446 Macau|macao^China (SAR)',
  sas: '086 British Indian Ocean Territory|chagos islands|chagos^UK',
  sea: 'CX Christmas and Cocos Islands|christmas island|cocos islands^Australia',
  naf: '732 Western Sahara^Disputed (Morocco)',
  waf: '654 Saint Helena|saint helena ascension and tristan da cunha^UK',
  saf: 'RE Réunion^France; YT Mayotte^France',
  aus: '540 New Caledonia^France; 574 Norfolk Island^Australia',
  pac: '316 Guam^USA; 580 Northern Mariana Islands^USA; 016 American Samoa^USA; 258 French Polynesia|tahiti^France; 876 Wallis and Futuna^France; 184 Cook Islands^New Zealand; 570 Niue^New Zealand; TK Tokelau^New Zealand; 612 Pitcairn Islands|pitcairn^UK',
};

// Capitals for the sovereign countries in REGION_DEFS, keyed by ISO code.
// The first form is the answer shown; every form is accepted when typing.
// Policy: use the declared capital, and accept legitimate seats of government and
// common alternate spellings. Former capitals are not accepted (Abuja, not Lagos).
const CAPITAL_DEFS = {
  // North America
  '124': ["Ottawa"],
  '840': ["Washington, D.C.", "Washington DC", "Washington"],
  '484': ["Mexico City", "Ciudad de Mexico", "Mexico"],

  // Central America
  '084': ["Belmopan"],
  '320': ["Guatemala City", "Guatemala"],
  '340': ["Tegucigalpa"],
  '222': ["San Salvador"],
  '558': ["Managua"],
  '188': ["San José"],
  '591': ["Panama City", "Panama"],

  // Caribbean
  '192': ["Havana"],
  '388': ["Kingston"],
  '332': ["Port-au-Prince"],
  '214': ["Santo Domingo"],
  '044': ["Nassau"],
  '780': ["Port of Spain"],
  '052': ["Bridgetown"],
  '662': ["Castries"],
  '670': ["Kingstown"],
  '308': ["St. George's", "Saint George's"],
  '028': ["Saint John's", "St. John's"],
  '212': ["Roseau"],
  '659': ["Basseterre"],

  // South America
  '032': ["Buenos Aires"],
  '068': ["Sucre", "La Paz"],
  '076': ["Brasília", "Brasilia"],
  '152': ["Santiago"],
  '170': ["Bogotá", "Bogota"],
  '218': ["Quito"],
  '328': ["Georgetown"],
  '600': ["Asunción", "Asuncion"],
  '604': ["Lima"],
  '740': ["Paramaribo"],
  '858': ["Montevideo"],
  '862': ["Caracas"],

  // Northern Europe
  '352': ["Reykjavík", "Reykjavik"],
  '578': ["Oslo"],
  '752': ["Stockholm"],
  '246': ["Helsinki"],
  '208': ["Copenhagen"],
  '233': ["Tallinn"],
  '428': ["Riga"],
  '440': ["Vilnius"],
  '826': ["London"],
  '372': ["Dublin"],

  // Western Europe
  '250': ["Paris"],
  '056': ["Brussels"],
  '528': ["Amsterdam", "The Hague"],
  '442': ["Luxembourg", "Luxembourg City"],
  '276': ["Berlin"],
  '756': ["Bern", "Berne"],
  '040': ["Vienna"],
  '438': ["Vaduz"],
  '492': ["Monaco"],

  // Southern Europe
  '620': ["Lisbon"],
  '724': ["Madrid"],
  '020': ["Andorra la Vella"],
  '380': ["Rome"],
  '674': ["San Marino"],
  '336': ["Vatican City"],
  '470': ["Valletta"],
  '300': ["Athens"],
  '196': ["Nicosia"],

  // Balkans
  '705': ["Ljubljana"],
  '191': ["Zagreb"],
  '070': ["Sarajevo"],
  '688': ["Belgrade"],
  '499': ["Podgorica"],
  'XK': ["Pristina", "Prishtina"],
  '008': ["Tirana"],
  '807': ["Skopje"],
  '100': ["Sofia"],

  // Eastern Europe
  '616': ["Warsaw"],
  '203': ["Prague"],
  '703': ["Bratislava"],
  '348': ["Budapest"],
  '642': ["Bucharest"],
  '498': ["Chișinău", "Chisinau"],
  '804': ["Kyiv", "Kiev"],
  '112': ["Minsk"],
  '643': ["Moscow"],

  // Middle East
  '792': ["Ankara"],
  '760': ["Damascus"],
  '422': ["Beirut"],
  '376': ["Jerusalem"],
  '275': ["Ramallah", "East Jerusalem"],
  '400': ["Amman"],
  '368': ["Baghdad"],
  '364': ["Tehran"],
  '682': ["Riyadh"],
  '414': ["Kuwait City", "Kuwait"],
  '048': ["Manama"],
  '634': ["Doha"],
  '784': ["Abu Dhabi"],
  '512': ["Muscat"],
  '887': ["Sana'a", "Sanaa", "Aden"],

  // Caucasus & Central Asia
  '268': ["Tbilisi"],
  '051': ["Yerevan"],
  '031': ["Baku"],
  '398': ["Astana", "Nur-Sultan"],
  '860': ["Tashkent"],
  '795': ["Ashgabat"],
  '417': ["Bishkek"],
  '762': ["Dushanbe"],

  // South Asia
  '004': ["Kabul"],
  '586': ["Islamabad"],
  '356': ["New Delhi", "Delhi"],
  '524': ["Kathmandu"],
  '064': ["Thimphu"],
  '050': ["Dhaka"],
  '144': ["Sri Jayawardenepura Kotte", "Kotte", "Colombo"],
  '462': ["Malé", "Male"],

  // East Asia
  '156': ["Beijing", "Peking"],
  '496': ["Ulaanbaatar", "Ulan Bator"],
  '408': ["Pyongyang"],
  '410': ["Seoul"],
  '392': ["Tokyo"],
  '158': ["Taipei"],

  // Southeast Asia
  '104': ["Naypyidaw", "Nay Pyi Taw", "Naypyitaw"],
  '764': ["Bangkok"],
  '418': ["Vientiane"],
  '116': ["Phnom Penh"],
  '704': ["Hanoi"],
  '458': ["Kuala Lumpur", "Putrajaya"],
  '702': ["Singapore"],
  '360': ["Jakarta", "Nusantara"],
  '096': ["Bandar Seri Begawan"],
  '608': ["Manila"],
  '626': ["Dili"],

  // North Africa
  '504': ["Rabat"],
  '012': ["Algiers"],
  '788': ["Tunis"],
  '434': ["Tripoli"],
  '818': ["Cairo"],
  '729': ["Khartoum"],

  // West Africa
  '478': ["Nouakchott"],
  '686': ["Dakar"],
  '270': ["Banjul"],
  '624': ["Bissau"],
  '324': ["Conakry"],
  '694': ["Freetown"],
  '430': ["Monrovia"],
  '384': ["Yamoussoukro", "Abidjan"],
  '288': ["Accra"],
  '768': ["Lomé", "Lome"],
  '204': ["Porto-Novo", "Cotonou"],
  '854': ["Ouagadougou"],
  '466': ["Bamako"],
  '562': ["Niamey"],
  '566': ["Abuja"],
  '132': ["Praia"],

  // Central Africa
  '148': ["N'Djamena", "Ndjamena"],
  '140': ["Bangui"],
  '120': ["Yaoundé", "Yaounde"],
  '226': ["Malabo"],
  '266': ["Libreville"],
  '178': ["Brazzaville"],
  '180': ["Kinshasa"],
  '678': ["São Tomé", "Sao Tome"],
  '024': ["Luanda"],

  // East Africa
  '232': ["Asmara"],
  '231': ["Addis Ababa"],
  '262': ["Djibouti", "Djibouti City"],
  '706': ["Mogadishu"],
  '728': ["Juba"],
  '404': ["Nairobi"],
  '800': ["Kampala"],
  '646': ["Kigali"],
  '108': ["Gitega"],
  '834': ["Dodoma", "Dar es Salaam"],
  '690': ["Victoria"],

  // Southern Africa
  '894': ["Lusaka"],
  '454': ["Lilongwe"],
  '508': ["Maputo"],
  '716': ["Harare"],
  '072': ["Gaborone"],
  '516': ["Windhoek"],
  '710': ["Pretoria", "Cape Town", "Bloemfontein"],
  '426': ["Maseru"],
  '748': ["Mbabane", "Lobamba"],
  '450': ["Antananarivo"],
  '480': ["Port Louis"],
  '174': ["Moroni"],

  // Australia & Melanesia
  '036': ["Canberra"],
  '554': ["Wellington"],
  '598': ["Port Moresby"],
  '090': ["Honiara"],
  '548': ["Port Vila"],
  '242': ["Suva"],

  // Pacific Islands
  '882': ["Apia"],
  '776': ["Nuku'alofa", "Nukualofa"],
  '296': ["South Tarawa", "Tarawa"],
  '798': ["Funafuti"],
  '520': ["Yaren"],
  '584': ["Majuro"],
  '583': ["Palikir"],
  '585': ["Ngerulmud"],
};

// Capital coordinates [lon, lat], keyed by the same ISO codes as CAPITAL_DEFS.
// Cities come from Natural Earth's 1:50m populated places (public domain); the
// handful where Natural Earth still marks the former seat (Gitega, Dodoma,
// Porto-Novo, Sri Jayawardenepura Kotte, Ngerulmud) plus Ramallah, Yaren and
// Juba are set by hand.
const CAPITAL_COORDS = {
  // North America
  '124': [-75.7, 45.42], // Ottawa
  '840': [-77.01, 38.9], // Washington, D.C.
  '484': [-99.13, 19.44], // Mexico City

  // Central America
  '084': [-88.77, 17.25], // Belmopan
  '320': [-90.53, 14.62], // Guatemala City
  '340': [-87.22, 14.1], // Tegucigalpa
  '222': [-89.2, 13.71], // San Salvador
  '558': [-86.27, 12.15], // Managua
  '188': [-84.09, 9.94], // San José
  '591': [-79.53, 8.97], // Panama City

  // Caribbean
  '192': [-82.37, 23.13], // Havana
  '388': [-76.77, 17.98], // Kingston
  '332': [-72.34, 18.54], // Port-au-Prince
  '214': [-69.9, 18.47], // Santo Domingo
  '044': [-77.35, 25.08], // Nassau
  '780': [-61.52, 10.65], // Port of Spain
  '052': [-59.62, 13.1], // Bridgetown
  '662': [-61, 14], // Castries
  '670': [-61.21, 13.15], // Kingstown
  '308': [-61.74, 12.05], // St. George's
  '028': [-61.85, 17.12], // Saint John's
  '212': [-61.39, 15.3], // Roseau
  '659': [-62.72, 17.3], // Basseterre

  // South America
  '032': [-58.4, -34.6], // Buenos Aires
  '068': [-65.26, -19.04], // Sucre
  '076': [-47.92, -15.78], // Brasília
  '152': [-70.67, -33.45], // Santiago
  '170': [-74.09, 4.6], // Bogotá
  '218': [-78.5, -0.21], // Quito
  '328': [-58.17, 6.8], // Georgetown
  '600': [-57.64, -25.29], // Asunción
  '604': [-77.05, -12.05], // Lima
  '740': [-55.17, 5.84], // Paramaribo
  '858': [-56.17, -34.86], // Montevideo
  '862': [-66.92, 10.5], // Caracas

  // Northern Europe
  '352': [-21.95, 64.15], // Reykjavík
  '578': [10.75, 59.92], // Oslo
  '752': [18.1, 59.35], // Stockholm
  '246': [24.93, 60.18], // Helsinki
  '208': [12.56, 55.68], // Copenhagen
  '233': [24.73, 59.43], // Tallinn
  '428': [24.1, 56.95], // Riga
  '440': [25.32, 54.68], // Vilnius
  '826': [-0.12, 51.5], // London
  '372': [-6.25, 53.34], // Dublin

  // Western Europe
  '250': [2.33, 48.87], // Paris
  '056': [4.33, 50.84], // Brussels
  '528': [4.91, 52.35], // Amsterdam
  '442': [6.13, 49.61], // Luxembourg
  '276': [13.4, 52.52], // Berlin
  '756': [7.47, 46.92], // Bern
  '040': [16.36, 48.2], // Vienna
  '438': [9.52, 47.13], // Vaduz
  '492': [7.41, 43.74], // Monaco

  // Southern Europe
  '620': [-9.15, 38.72], // Lisbon
  '724': [-3.69, 40.4], // Madrid
  '020': [1.52, 42.5], // Andorra la Vella
  '380': [12.48, 41.9], // Rome
  '674': [12.44, 43.94], // San Marino
  '336': [12.45, 41.9], // Vatican City
  '470': [14.51, 35.9], // Valletta
  '300': [23.73, 37.99], // Athens
  '196': [33.37, 35.17], // Nicosia

  // Balkans
  '705': [14.51, 46.06], // Ljubljana
  '191': [16, 45.8], // Zagreb
  '070': [18.38, 43.85], // Sarajevo
  '688': [20.47, 44.82], // Belgrade
  '499': [19.27, 42.47], // Podgorica
  'XK': [21.17, 42.67], // Pristina
  '008': [19.82, 41.33], // Tirana
  '807': [21.43, 42], // Skopje
  '100': [23.31, 42.69], // Sofia

  // Eastern Europe
  '616': [21, 52.25], // Warsaw
  '203': [14.46, 50.09], // Prague
  '703': [17.12, 48.15], // Bratislava
  '348': [19.08, 47.5], // Budapest
  '642': [26.1, 44.44], // Bucharest
  '498': [28.86, 47.01], // Chișinău
  '804': [30.51, 50.44], // Kyiv
  '112': [27.56, 53.9], // Minsk
  '643': [37.61, 55.75], // Moscow

  // Middle East
  '792': [32.86, 39.93], // Ankara
  '760': [36.3, 33.5], // Damascus
  '422': [35.51, 33.87], // Beirut
  '376': [35.21, 31.78], // Jerusalem
  '275': [35.2, 31.9], // Ramallah
  '400': [35.93, 31.95], // Amman
  '368': [44.39, 33.34], // Baghdad
  '364': [51.42, 35.67], // Tehran
  '682': [46.77, 24.64], // Riyadh
  '414': [47.98, 29.37], // Kuwait City
  '048': [50.58, 26.24], // Manama
  '634': [51.53, 25.29], // Doha
  '784': [54.37, 24.47], // Abu Dhabi
  '512': [58.59, 23.61], // Muscat
  '887': [44.2, 15.36], // Sana'a

  // Caucasus & Central Asia
  '268': [44.79, 41.73], // Tbilisi
  '051': [44.51, 40.18], // Yerevan
  '031': [49.86, 40.4], // Baku
  '398': [71.43, 51.18], // Astana
  '860': [69.29, 41.31], // Tashkent
  '795': [58.38, 37.95], // Ashgabat
  '417': [74.58, 42.88], // Bishkek
  '762': [68.77, 38.56], // Dushanbe

  // South Asia
  '004': [69.18, 34.52], // Kabul
  '586': [73.16, 33.7], // Islamabad
  '356': [77.2, 28.6], // New Delhi
  '524': [85.31, 27.72], // Kathmandu
  '064': [89.64, 27.47], // Thimphu
  '050': [90.41, 23.73], // Dhaka
  '144': [79.92, 6.89], // Sri Jayawardenepura Kotte
  '462': [73.5, 4.17], // Malé

  // East Asia
  '156': [116.39, 39.93], // Beijing
  '496': [106.91, 47.92], // Ulaanbaatar
  '408': [125.75, 39.02], // Pyongyang
  '410': [127, 37.57], // Seoul
  '392': [139.75, 35.69], // Tokyo
  '158': [121.57, 25.04], // Taipei

  // Southeast Asia
  '104': [96.12, 19.77], // Naypyidaw
  '764': [100.51, 13.75], // Bangkok
  '418': [102.6, 17.97], // Vientiane
  '116': [104.91, 11.55], // Phnom Penh
  '704': [105.85, 21.04], // Hanoi
  '458': [101.7, 3.17], // Kuala Lumpur
  '702': [103.85, 1.29], // Singapore
  '360': [106.83, -6.17], // Jakarta
  '096': [114.93, 4.88], // Bandar Seri Begawan
  '608': [120.98, 14.61], // Manila
  '626': [125.58, -8.56], // Dili

  // North Africa
  '504': [-6.84, 34.03], // Rabat
  '012': [3.05, 36.77], // Algiers
  '788': [10.18, 36.8], // Tunis
  '434': [13.18, 32.89], // Tripoli
  '818': [31.25, 30.05], // Cairo
  '729': [32.53, 15.59], // Khartoum

  // West Africa
  '478': [-15.98, 18.09], // Nouakchott
  '686': [-17.48, 14.72], // Dakar
  '270': [-16.59, 13.45], // Banjul
  '624': [-15.6, 11.87], // Bissau
  '324': [-13.68, 9.53], // Conakry
  '694': [-13.24, 8.47], // Freetown
  '430': [-10.8, 6.31], // Monrovia
  '384': [-5.28, 6.82], // Yamoussoukro
  '288': [-0.22, 5.55], // Accra
  '768': [1.22, 6.13], // Lomé
  '204': [2.63, 6.5], // Porto-Novo
  '854': [-1.53, 12.37], // Ouagadougou
  '466': [-8, 12.65], // Bamako
  '562': [2.11, 13.52], // Niamey
  '566': [7.53, 9.09], // Abuja
  '132': [-23.52, 14.92], // Praia

  // Central Africa
  '148': [15.05, 12.12], // N'Djamena
  '140': [18.56, 4.37], // Bangui
  '120': [11.51, 3.87], // Yaoundé
  '226': [8.78, 3.75], // Malabo
  '266': [9.46, 0.39], // Libreville
  '178': [15.28, -4.26], // Brazzaville
  '180': [15.31, -4.33], // Kinshasa
  '678': [6.73, 0.33], // São Tomé
  '024': [13.23, -8.84], // Luanda

  // East Africa
  '232': [38.93, 15.33], // Asmara
  '231': [38.7, 9.04], // Addis Ababa
  '262': [43.15, 11.6], // Djibouti
  '706': [45.36, 2.07], // Mogadishu
  '728': [31.58, 4.85], // Juba
  '404': [36.81, -1.28], // Nairobi
  '800': [32.58, 0.32], // Kampala
  '646': [30.06, -1.95], // Kigali
  '108': [29.93, -3.43], // Gitega
  '834': [35.74, -6.16], // Dodoma
  '690': [55.45, -4.62], // Victoria

  // Southern Africa
  '894': [28.28, -15.41], // Lusaka
  '454': [33.78, -13.98], // Lilongwe
  '508': [32.59, -25.95], // Maputo
  '716': [31.04, -17.82], // Harare
  '072': [25.91, -24.65], // Gaborone
  '516': [17.08, -22.57], // Windhoek
  '710': [28.23, -25.7], // Pretoria
  '426': [27.48, -29.32], // Maseru
  '748': [31.13, -26.32], // Mbabane
  '450': [47.51, -18.91], // Antananarivo
  '480': [57.5, -20.17], // Port Louis
  '174': [43.24, -11.7], // Moroni

  // Australia & Melanesia
  '036': [149.13, -35.28], // Canberra
  '554': [174.78, -41.3], // Wellington
  '598': [147.19, -9.46], // Port Moresby
  '090': [159.95, -9.44], // Honiara
  '548': [168.32, -17.73], // Port Vila
  '242': [178.44, -18.13], // Suva

  // Pacific Islands
  '882': [-171.74, -13.84], // Apia
  '776': [-175.22, -21.14], // Nuku'alofa
  '296': [173.02, 1.34], // South Tarawa
  '798': [179.22, -8.52], // Funafuti
  '520': [166.92, -0.55], // Yaren
  '584': [171.38, 7.1], // Majuro
  '583': [158.15, 6.92], // Palikir
  '585': [134.62, 7.5], // Ngerulmud
};

// Map pieces without an ISO id (or that should be dissolved into a country).
const NAME_TO_CODE = { 'Kosovo': 'XK', 'Somaliland': '706', 'N. Cyprus': '196', 'Indian Ocean Ter.': 'CX' };
// Overseas parts that Natural Earth draws as part of the parent country:
// [parent, new code, test on the polygon's centroid (lon, lat)].
const SPLITS = [
  ['250', 'GF', (x, y) => x > -56 && x < -50 && y > 1 && y < 7],
  ['250', 'GP', (x, y) => x > -62 && x < -60.9 && y > 15.8 && y < 16.6],
  ['250', 'MQ', (x, y) => x > -61.4 && x < -60.7 && y > 14.3 && y < 15],
  ['250', 'RE', (x, y) => x > 55 && x < 56 && y > -21.5 && y < -20.7],
  ['250', 'YT', (x, y) => x > 44.8 && x < 45.5 && y > -13.2 && y < -12.4],
  ['528', 'BQ', (x, y) => x < -60],
  ['578', 'SJ', (x, y) => y > 73.5 || x < 0],
  ['554', 'TK', (x, y) => x < -170 && y > -12],
];
// Nicer names for the shapes that are never quizzed.
const EXTRA_NAMES = { '260': 'French Southern & Antarctic Lands', '334': 'Heard & McDonald Islands', 'x-Siachen Glacier': 'Siachen Glacier (disputed)' };
