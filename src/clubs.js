// Written by tools/clubs.mjs. Player names, positions and numbers from the EA SPORTS FC 27 ratings database (ea.com).
export const CLUBS = ["Premier League|4-3-3|Arsenal|ARS|Emirates Stadium|#db0007|#ffffff|#ffffff|sleeves|#ffffff|#db0007|#12223f|#c9b26a|.7|.8",
"Premier League|4-2-3-1|Aston Villa|AVL|Villa Park|#670e36|#95bfe5|#95bfe5|sleeves|#ffffff|#95bfe5|#ffffff|#670e36|.58|.7",
"Premier League|4-2-3-1|Chelsea|CHE|Stamford Bridge|#034694|#034694|#ffffff|plain|#034694|#ffffff|#f3efe4|#034694|.68|.75",
"Premier League|4-2-3-1|Everton|EVE|Hill Dickinson Stadium|#003399|#003399|#ffffff|plain|#ffffff|#ffffff|#f2e6c4|#1b2a4a|.45|.65",
"Premier League|4-2-2-2|Liverpool|LIV|Anfield|#c8102e|#c8102e|#ffffff|plain|#c8102e|#c8102e|#f3ede0|#a50e26|.68|.85",
"Premier League|4-3-3|Manchester City|MCI|Etihad Stadium|#6cabdd|#6cabdd|#ffffff|plain|#ffffff|#6cabdd|#15171c|#c6e03a|.8|.8",
"Premier League|4-2-3-1|Manchester United|MUN|Old Trafford|#da291c|#da291c|#ffffff|plain|#ffffff|#15161a|#f4f4f4|#5b2a86|.58|.7",
"Premier League|4-4-2|Newcastle United|NEW|St James' Park|#ffffff|#17181c|#17181c|stripes|#17181c|#17181c|#1c4a3f|#e0c98a|.52|.85",
"Premier League|4-2-3-1|Nottingham Forest|NFO|City Ground|#dd0000|#dd0000|#ffffff|plain|#ffffff|#dd0000|#f4f4f4|#dd0000|.42|.6",
"Premier League|4-3-3|Tottenham Hotspur|TOT|Tottenham Hotspur Stadium|#ffffff|#ffffff|#132257|plain|#132257|#ffffff|#16181d|#c9cdd6|.6|.8",
"Premier League|4-2-3-1|Fulham|FUL|Craven Cottage|#ffffff|#ffffff|#15161a|plain|#15161a|#ffffff|#c4122f|#ffffff|.55|.6",
"Premier League|3-4-3|Crystal Palace|CRY|Selhurst Park|#1b458f|#c4122e|#ffffff|stripes|#1b458f|#1b458f|#f4e04d|#1b458f|.45|.75",
"Premier League|4-2-3-1|Brighton & Hove Albion|BHA|Amex Stadium|#0057b8|#ffffff|#ffffff|stripes|#0057b8|#ffffff|#f5d84a|#1a2340|.63|.75",
"Premier League|4-3-3|Brentford|BRE|Gtech Community Stadium|#e30613|#ffffff|#ffffff|stripes|#17181c|#17181c|#1c2b4a|#7fd0e8|.45|.75",
"Premier League|4-2-3-1|Bournemouth|BOU|Vitality Stadium|#da291c|#15161a|#ffffff|stripes|#15161a|#15161a|#f1ede2|#da291c|.52|.9",
"Premier League|4-3-3|Leeds United|LEE|Elland Road|#ffffff|#ffffff|#1d428a|plain|#ffffff|#ffffff|#1d2f5e|#ffcd00|.5|.8",
"Premier League|4-2-3-1|Sunderland|SUN|Stadium of Light|#eb172b|#ffffff|#ffffff|stripes|#15161a|#15161a|#1f3b70|#e9c46a|.47|.7",
"Premier League|4-2-3-1|Coventry City|COV|Coventry Building Society Arena|#7cc4ee|#7cc4ee|#14264a|plain|#7cc4ee|#7cc4ee|#15161a|#7cc4ee|.5|.7",
"Premier League|4-2-3-1|Hull City|HUL|MKM Stadium|#f18a01|#15161a|#15161a|stripes|#15161a|#f18a01|#f4f4f4|#f18a01|.45|.6",
"Premier League|4-2-3-1|Ipswich Town|IPS|Portman Road|#2447b2|#2447b2|#ffffff|plain|#ffffff|#2447b2|#f4f0e6|#b0182c|.5|.65",
"La Liga|4-2-3-1|Atletico Madrid|ATM|Riyadh Air Metropolitano|#cb3524|#ffffff|#1d3a7a|stripes|#1d3a7a|#cb3524|#1b2340|#e8475b|.48|.7",
"La Liga|4-3-3|Barcelona|BAR|Spotify Camp Nou|#a50044|#004d98|#edbb00|stripes|#004d98|#004d98|#f0c33c|#7a1238|.82|.92",
"La Liga|4-2-3-1|Deportivo La Coruna|DEP|Riazor|#2458b8|#ffffff|#ffffff|stripes|#2458b8|#2458b8|#23262d|#8fc1ee|.5|.6",
"La Liga|4-2-3-1|Real Madrid|RMA|Santiago Bernabeu|#ffffff|#ffffff|#c4a052|plain|#ffffff|#ffffff|#16294f|#e6ecf5|.65|.72",
"La Liga|4-2-3-1|Athletic Club|ATH|San Mames|#ee2523|#ffffff|#15161a|stripes|#15161a|#15161a|#2050a0|#ffffff|.48|.85",
"La Liga|4-3-3|Real Betis|BET|Benito Villamarin|#0bb363|#ffffff|#ffffff|stripes|#ffffff|#0bb363|#1f2a4d|#0bb363|.6|.62",
"La Liga|4-4-2|Celta Vigo|CEL|Balaidos|#8ac3ee|#8ac3ee|#c8102e|plain|#ffffff|#8ac3ee|#1b1d24|#8ac3ee|.55|.65",
"La Liga|4-2-3-1|Espanyol|ESP|RCDE Stadium|#2f7fd0|#ffffff|#ffffff|stripes|#2f7fd0|#2f7fd0|#1b2036|#e23b4b|.42|.65",
"La Liga|4-2-3-1|Racing Santander|RAC|El Sardinero|#ffffff|#ffffff|#167a4b|plain|#15161a|#15161a|#167a4b|#ffffff|.52|.65",
"La Liga|4-3-3|Real Sociedad|RSO|Reale Arena|#0067b1|#ffffff|#ffffff|stripes|#ffffff|#0067b1|#15161a|#e4b04a|.62|.75",
"La Liga|4-3-3|Valencia|VAL|Mestalla|#ffffff|#ffffff|#15161a|plain|#15161a|#ffffff|#ee7a1f|#15161a|.48|.6",
"La Liga|4-2-3-1|Alaves|ALA|Mendizorrotza|#1d50a5|#ffffff|#ffffff|stripes|#1d50a5|#ffffff|#f1ede4|#1d50a5|.4|.7",
"La Liga|4-3-3|Elche|ELC|Martinez Valero|#ffffff|#06804a|#06804a|band|#ffffff|#ffffff|#06804a|#ffffff|.6|.55",
"La Liga|4-2-3-1|Osasuna|OSA|El Sadar|#c4122f|#c4122f|#14284f|plain|#14284f|#14284f|#1b1d24|#c4122f|.45|.7",
"La Liga|4-2-3-1|Rayo Vallecano|RAY|Vallecas|#ffffff|#e53027|#e53027|sash|#ffffff|#ffffff|#17181c|#e53027|.52|.85",
"La Liga|4-2-3-1|Sevilla|SEV|Ramon Sanchez-Pizjuan|#ffffff|#ffffff|#d81e2c|plain|#ffffff|#ffffff|#c8102e|#ffffff|.5|.65",
"La Liga|4-2-3-1|Villarreal|VIL|Estadio de la Ceramica|#ffe34d|#ffe34d|#164a94|plain|#ffe34d|#ffe34d|#16305e|#ffe34d|.52|.65",
"La Liga|4-2-3-1|Malaga|MLG|La Rosaleda|#5fb0e6|#ffffff|#ffffff|stripes|#ffffff|#5fb0e6|#462a6e|#ffffff|.5|.65",
"La Liga|4-3-3|Levante|LEV|Ciutat de Valencia|#a5193d|#14448c|#ffd447|stripes|#14448c|#14448c|#f2f2f2|#14448c|.47|.6",
"La Liga|4-3-3|Getafe|GET|Coliseum|#1b5cb0|#1b5cb0|#ffffff|plain|#1b5cb0|#1b5cb0|#d62b38|#ffffff|.33|.8",
"Serie A|4-2-3-1|Juventus|JUV|Allianz Stadium|#ffffff|#15161a|#15161a|stripes|#ffffff|#ffffff|#1e2f63|#e9c9d6|.6|.7",
"Serie A|4-2-3-1|Napoli|NAP|Diego Armando Maradona|#12a0d7|#12a0d7|#ffffff|plain|#ffffff|#12a0d7|#f4f4f4|#12a0d7|.6|.7",
"Serie A|4-3-3|Parma|PAR|Ennio Tardini|#ffffff|#ffffff|#15161a|plain|#15161a|#ffffff|#f1c622|#1f3f94|.45|.6",
"Serie A|3-4-2-1|Roma|ROM|Stadio Olimpico|#8e1f2f|#8e1f2f|#f0bc42|plain|#8e1f2f|#8e1f2f|#f1ece0|#8e1f2f|.55|.85",
"Serie A|3-5-2|Torino|TOR|Olimpico Grande Torino|#8a1e03|#8a1e03|#ffffff|plain|#ffffff|#8a1e03|#f4f4f4|#8a1e03|.47|.7",
"Serie A|4-2-3-1|Bologna|BOL|Renato Dall'Ara|#a21c26|#1a2f48|#ffffff|stripes|#ffffff|#1a2f48|#f4f4f4|#a21c26|.58|.85",
"Serie A|3-5-2|Udinese|UDI|Bluenergy Stadium|#ffffff|#15161a|#15161a|stripes|#15161a|#ffffff|#e8c23a|#15161a|.42|.6",
"Serie A|4-2-2-2|Lecce|LEC|Via del Mare|#f6d13a|#d2232a|#1b3f8b|stripes|#1b3f8b|#1b3f8b|#f4f4f4|#d2232a|.4|.6",
"Serie A|4-2-3-1|Como|COM|Giuseppe Sinigaglia|#1a4c9c|#1a4c9c|#ffffff|plain|#1a4c9c|#1a4c9c|#f4f4f4|#1a4c9c|.72|.85",
"Serie A|4-4-2|Cagliari|CAG|Unipol Domus|#b01028|#12264c|#ffffff|half|#12264c|#12264c|#f4f4f4|#b01028|.42|.6",
"Serie A|4-2-3-1|Fiorentina|FIO|Artemio Franchi|#5b2b82|#5b2b82|#ffffff|plain|#5b2b82|#5b2b82|#f4f4f4|#5b2b82|.55|.65",
"Serie A|3-5-2|Genoa|GEN|Luigi Ferraris|#c1121f|#14284f|#ffffff|half|#14284f|#14284f|#f4f4f4|#c1121f|.43|.65",
"Serie A|4-3-3|Lazio|LAZ|Stadio Olimpico|#87d8f7|#87d8f7|#ffffff|plain|#ffffff|#87d8f7|#14264a|#87d8f7|.52|.65",
"Serie A|3-4-3|Atalanta|ATA|Gewiss Stadium|#1e71b8|#15161a|#ffffff|stripes|#15161a|#15161a|#f4f4f4|#1e71b8|.56|.88",
"Serie A|3-5-2|Inter|INT|San Siro|#0a5cb8|#15161a|#f0c75e|stripes|#15161a|#15161a|#f4f4f4|#0a5cb8|.62|.72",
"Serie A|4-3-3|AC Milan|MIL|San Siro|#c8102e|#15161a|#ffffff|stripes|#ffffff|#15161a|#f4f4f4|#c8102e|.56|.68",
"Serie A|4-3-3|Sassuolo|SAS|Mapei Stadium|#0ba34c|#15161a|#ffffff|stripes|#15161a|#15161a|#f4f4f4|#0ba34c|.52|.6",
"Serie A|4-4-2|Monza|MON|U-Power Stadium|#d9102b|#d9102b|#ffffff|plain|#d9102b|#d9102b|#f4f4f4|#d9102b|.48|.6",
"Serie A|3-5-2|Venezia|VEN|Pier Luigi Penzo|#17181c|#17181c|#f08a2c|plain|#17181c|#17181c|#f4efe4|#1c6b4c|.52|.62",
"Serie A|4-3-3|Frosinone|FRO|Benito Stirpe|#ffd43a|#ffd43a|#1b4fa0|plain|#1b4fa0|#ffd43a|#1b4fa0|#ffd43a|.46|.6",
"Bundesliga|4-3-3|RB Leipzig|RBL|Red Bull Arena|#ffffff|#ffffff|#dd0741|plain|#dd0741|#ffffff|#1c2338|#dd0741|.55|.9",
"Bundesliga|4-2-3-1|Hamburger SV|HSV|Volksparkstadion|#ffffff|#ffffff|#0a3f86|plain|#d5202c|#0a3f86|#17305e|#ffffff|.5|.65",
"Bundesliga|4-2-3-1|Koln|KOE|RheinEnergieStadion|#ffffff|#ffffff|#e1000f|plain|#ffffff|#ffffff|#d3101f|#ffffff|.48|.75",
"Bundesliga|4-2-3-1|Bayern Munich|FCB|Allianz Arena|#dc052d|#dc052d|#ffffff|plain|#dc052d|#dc052d|#f2f0ea|#a3192e|.75|.92",
"Bundesliga|3-4-2-1|Borussia Dortmund|BVB|Signal Iduna Park|#fde100|#fde100|#15161a|plain|#15161a|#fde100|#17181c|#fde100|.6|.75",
"Bundesliga|3-4-3|Bayer Leverkusen|B04|BayArena|#e32221|#15161a|#ffffff|half|#15161a|#15161a|#f4f4f4|#e32221|.66|.8",
"Bundesliga|3-4-2-1|Borussia Monchengladbach|BMG|Borussia-Park|#ffffff|#ffffff|#15161a|plain|#ffffff|#ffffff|#17181c|#2aa35a|.5|.65",
"Bundesliga|4-2-3-1|Freiburg|SCF|Europa-Park Stadion|#d2101e|#d2101e|#ffffff|plain|#15161a|#d2101e|#f4f4f4|#15161a|.5|.75",
"Bundesliga|4-4-2|Stuttgart|VFB|MHPArena|#ffffff|#e32219|#e32219|band|#ffffff|#ffffff|#c8141c|#ffffff|.65|.8",
"Bundesliga|4-2-3-1|Werder Bremen|SVW|Weserstadion|#1d9053|#1d9053|#ffffff|plain|#ffffff|#1d9053|#f4f4f4|#1d9053|.5|.7",
"Bundesliga|4-3-3|Mainz|M05|Mewa Arena|#c3141e|#c3141e|#ffffff|plain|#ffffff|#c3141e|#f4f4f4|#c3141e|.45|.85",
"Bundesliga|4-2-3-1|Eintracht Frankfurt|SGE|Deutsche Bank Park|#17181c|#e1000f|#ffffff|stripes|#17181c|#17181c|#f4f4f4|#e1000f|.5|.75",
"Bundesliga|3-5-2|Union Berlin|FCU|An der Alten Forsterei|#eb1923|#eb1923|#ffffff|plain|#ffffff|#eb1923|#f4f4f4|#eb1923|.36|.75",
"Bundesliga|3-5-2|Hoffenheim|TSG|PreZero Arena|#1c63b7|#1c63b7|#ffffff|plain|#1c63b7|#1c63b7|#f4f4f4|#1c63b7|.54|.82",
"Bundesliga|3-4-2-1|Augsburg|FCA|WWK Arena|#ffffff|#ffffff|#ba3733|plain|#ffffff|#ffffff|#1f5a3c|#ffffff|.42|.75",
"Bundesliga|4-2-3-1|Schalke|S04|Veltins-Arena|#004d9d|#004d9d|#ffffff|plain|#ffffff|#004d9d|#f4f4f4|#004d9d|.45|.75",
"Bundesliga|4-2-3-1|Elversberg|SVE|Ursapharm-Arena|#17181c|#17181c|#ffffff|plain|#17181c|#17181c|#f4f4f4|#17181c|.52|.7",
"Bundesliga|3-5-2|Paderborn|PAD|Home Deluxe Arena|#0a56a3|#17181c|#ffffff|stripes|#17181c|#0a56a3|#f4f4f4|#0a56a3|.56|.78",
"Ligue 1|4-3-3|Auxerre|AJA|Abbe-Deschamps|#ffffff|#ffffff|#1d5fb0|plain|#ffffff|#ffffff|#1d3f7c|#ffffff|.42|.65",
"Ligue 1|3-4-3|Lens|RCL|Bollaert-Delelis|#ec1c24|#ffd400|#ffd400|stripes|#15161a|#ec1c24|#17181c|#ffd400|.55|.88",
"Ligue 1|4-2-3-1|Lille|LIL|Decathlon Arena|#d5101f|#d5101f|#ffffff|plain|#1b2a50|#d5101f|#f4f4f4|#1b2a50|.58|.7",
"Ligue 1|4-2-3-1|Lyon|LYO|Groupama Stadium|#ffffff|#ffffff|#1b3f8f|plain|#ffffff|#ffffff|#1b2036|#d6202e|.6|.7",
"Ligue 1|4-3-3|Monaco|ASM|Stade Louis II|#e2202c|#ffffff|#ffffff|sash|#ffffff|#ffffff|#1b1d24|#c9a95a|.55|.82",
"Ligue 1|4-3-3|Nice|NCE|Allianz Riviera|#d81e2c|#15161a|#ffffff|stripes|#15161a|#15161a|#f4f4f4|#15161a|.52|.68",
"Ligue 1|4-3-3|Paris Saint-Germain|PSG|Parc des Princes|#0f2148|#da291c|#ffffff|centre|#0f2148|#0f2148|#f4f4f4|#0f2148|.84|.94",
"Ligue 1|4-2-3-1|Rennes|REN|Roazhon Park|#e2202c|#e2202c|#15161a|plain|#15161a|#15161a|#f4f4f4|#e2202c|.52|.7",
"Ligue 1|4-3-3|Strasbourg|RCS|La Meinau|#1aa0df|#1aa0df|#ffffff|plain|#ffffff|#1aa0df|#f4f4f4|#1aa0df|.6|.78",
"Ligue 1|4-4-2|Lorient|FCL|Le Moustoir|#f57f20|#f57f20|#15161a|plain|#15161a|#f57f20|#f4f4f4|#f57f20|.46|.65",
"Ligue 1|4-2-3-1|Marseille|MAR|Velodrome|#ffffff|#ffffff|#2faee0|plain|#ffffff|#ffffff|#16305e|#2faee0|.65|.85",
"Ligue 1|4-2-3-1|Brest|BRS|Francis-Le Ble|#e2202c|#e2202c|#ffffff|plain|#ffffff|#e2202c|#f4f4f4|#e2202c|.46|.7",
"Ligue 1|4-2-3-1|Angers|ANG|Raymond Kopa|#ffffff|#15161a|#15161a|stripes|#15161a|#ffffff|#c9a95a|#15161a|.4|.6",
"Ligue 1|4-4-2|Le Havre|HAC|Stade Oceane|#79bde8|#14264a|#ffffff|half|#14264a|#14264a|#f4f4f4|#14264a|.42|.65",
"Ligue 1|4-3-3|Toulouse|TFC|Stadium de Toulouse|#5b2a80|#5b2a80|#ffffff|plain|#5b2a80|#5b2a80|#f4f4f4|#5b2a80|.45|.8",
"Ligue 1|4-2-3-1|Paris FC|PFC|Jean-Bouin|#16305e|#16305e|#8ac3ee|plain|#16305e|#16305e|#f4f4f4|#16305e|.52|.65",
"Ligue 1|4-3-3|Troyes|TRO|Stade de l'Aube|#1a56a8|#1a56a8|#ffffff|plain|#ffffff|#1a56a8|#f4f4f4|#1a56a8|.48|.65",
"Ligue 1|4-4-2|Le Mans|LMF|Marie-Marvingt|#d2101e|#f3c31c|#f3c31c|stripes|#d2101e|#d2101e|#f4f4f4|#d2101e|.45|.65",
"Rest of the world|3-4-2-1|Benfica|SLB|Estadio da Luz|#e01a22|#e01a22|#ffffff|plain|#ffffff|#e01a22|#17181c|#e01a22|.62|.75",
"Rest of the world|4-3-3|Porto|FCP|Estadio do Dragao|#12479c|#ffffff|#ffffff|stripes|#12479c|#ffffff|#f07a28|#14264a|.62|.88",
"Rest of the world|3-4-2-1|Sporting CP|SCP|Jose Alvalade|#0a8a4c|#ffffff|#15161a|hoops|#15161a|#0a8a4c|#17181c|#0a8a4c|.65|.78",
"Rest of the world|4-2-3-1|Braga|BRG|Municipal de Braga|#d6101f|#ffffff|#ffffff|sleeves|#ffffff|#d6101f|#17181c|#d6101f|.62|.72",
"Rest of the world|3-5-2|Ajax|AJX|Johan Cruijff ArenA|#ffffff|#d2122e|#d2122e|centre|#ffffff|#ffffff|#17223f|#7fb5e6|.66|.75",
"Rest of the world|4-2-3-1|Feyenoord|FEY|De Kuip|#e2202c|#ffffff|#15161a|half|#15161a|#15161a|#17181c|#c9a95a|.6|.85",
"Rest of the world|4-2-3-1|PSV Eindhoven|PSV|Philips Stadion|#ed1c24|#ffffff|#15161a|stripes|#15161a|#ffffff|#1b2340|#ed1c24|.66|.88",
"Rest of the world|4-2-3-1|Galatasaray|GAL|Rams Park|#a90432|#fdb912|#ffffff|half|#a90432|#a90432|#f4f4f4|#a90432|.62|.85",
"Rest of the world|4-2-3-1 narrow|Fenerbahce|FEN|Sukru Saracoglu|#ffe14a|#14285a|#ffffff|stripes|#14285a|#14285a|#f4f4f4|#14285a|.6|.75",
"Rest of the world|4-2-3-1|Besiktas|BJK|Tupras Stadyumu|#ffffff|#15161a|#15161a|stripes|#15161a|#ffffff|#17181c|#ffffff|.55|.7",
"Rest of the world|4-3-3|Celtic|CLT|Celtic Park|#0b8f4d|#ffffff|#ffffff|hoops|#ffffff|#ffffff|#17181c|#d6e84a|.7|.8",
"Rest of the world|4-2-3-1|Rangers|RAN|Ibrox|#1b458f|#1b458f|#ffffff|plain|#ffffff|#15161a|#f4f4f4|#c4122e|.6|.72",
"Rest of the world|4-2-3-1|Al Hilal|HIL|Kingdom Arena|#0a4fa8|#0a4fa8|#ffffff|plain|#0a4fa8|#0a4fa8|#f4f4f4|#0a4fa8|.65|.65",
"Rest of the world|4-2-3-1|Al Ittihad|ITT|King Abdullah Sports City|#ffd200|#15161a|#15161a|stripes|#15161a|#15161a|#f4f4f4|#15161a|.58|.62",
"Rest of the world|4-2-3-1|Al Nassr|NAS|Al-Awwal Park|#ffd927|#ffd927|#1b4fa0|plain|#1b4fa0|#ffd927|#1b2a55|#ffd927|.6|.65",
"Rest of the world|4-2-3-1|Al Ahli|AHL|King Abdullah Sports City|#0a7d47|#0a7d47|#ffffff|plain|#ffffff|#0a7d47|#f4f4f4|#0a7d47|.56|.7",
"Rest of the world|4-2-3-1|LA Galaxy|LAG|Dignity Health Sports Park|#ffffff|#14264a|#14264a|sash|#ffffff|#ffffff|#14264a|#f3c31c|.58|.6",
"Rest of the world|4-4-2|Inter Miami|MIA|Nu Stadium|#f5b5c8|#f5b5c8|#15161a|plain|#f5b5c8|#f5b5c8|#17181c|#f5b5c8|.65|.5",
"Rest of the world|4-3-3|LAFC|LAF|BMO Stadium|#17181c|#17181c|#c39e6d|plain|#17181c|#17181c|#f4f4f4|#c39e6d|.5|.75"];
export const SQUADS = {
ARS: `i220901|David Raya||Spain|GK|189|1 88 59 86 88 88 58 86 59 31 1 3 1 30|20 12 15 26 14 19 18 65 43 68 67 11 14 29 87 86 88 86 88
i256197|Hincapié|Piero|Ecuador|LB CB|179|3 84 83 48 71 72 84 81 79 81 -1 2 3 24|79 73 38 55 43 41 62 87 77 69 74 85 85 87
i232580|Gabriel||Brazil|CB|186|4 89 64 44 64 66 91 84 61 71 -1 2 2 28|89 42 31 51 39 37 57 87 89 51 76 89 91 89
i243715|Saliba|William|France|CB|186|5 88 77 41 68 73 90 82 76 72 1 3 2 25|85 58 35 47 33 35 55 90 86 53 77 89 92 82
i251805|Timber|Jurriën|Holland|RB LB CB RM|179|2 84 76 48 76 78 83 78 76 79 1 3 3 25|78 79 31 42 46 41 70 86 77 71 75 83 85 76
i247851|Bruno Guimarães||Brazil|CM DM|179|6 86 59 75 85 84 80 80 63 90 1 3 3 28|76 80 63 79 82 73 83 78 73 73 88 82 82 86
i234378|Rice|Declan|England|DM CM|179|41 88 72 75 86 81 85 84 71 94 1 3 3 27|81 90 78 71 83 68 88 84 78 65 86 86 87 85
i222665|Ødegaard|Martin|Norway|CM AM|179|8 86 65 78 88 87 66 63 66 77 -1 2 5 27|55 85 82 68 80 76 84 63 55 83 88 69 69 64
i235794|Eze|Eberechi|England|AM LW CM LM|179|10 84 74 80 82 87 57 68 73 76 1 4 4 28|56 78 77 76 82 80 83 70 67 87 81 57 63 58
i241651|Gyökeres|Viktor|Sweden|ST|179|11 86 81 87 72 78 44 87 79 78 1 4 3 28|81 72 71 89 81 88 72 86 91 67 58 41 42 87
i246669|Saka|Bukayo|England|RW RM|179|7 87 79 82 85 87 60 73 81 83 -1 4 3 24|49 90 74 87 82 83 88 72 71 85 77 62 62 68
i206585|Kepa||Spain|GK|189|9 78 47 77 82 80 47 76 47 35 1 4 1 31|15 13 15 23 10 11 20 62 55 45 60 20 17 20 77 77 80 76 82
i248148|Zubimendi||Spain|DM CM|179|13 84 65 71 82 80 80 75 66 85 1 4 3 27|74 76 56 51 77 69 80 81 67 74 85 84 80 80
i227678|Konsa|Ezri|England|CB|186|15 84 71 55 72 75 86 80 70 79 1 3 2 28|82 65 38 38 41 55 64 85 79 67 73 84 87 80
i225193|Mikel Merino||Spain|CM ST AM|179|16 83 51 79 80 79 81 79 52 77 -1 3 3 30|87 77 69 70 76 80 80 88 78 63 80 83 82 83
i257711|Calafiori|Riccardo|Italy|LB CB CM|179|17 82 71 68 76 77 80 78 72 80 -1 5 3 24|80 79 65 50 70 64 76 85 76 69 71 81 80 79
i256948|Tzolis|Christos|Greece|LW LM|179|19 82 82 80 79 83 38 71 85 85 1 4 4 24|68 81 66 68 77 83 75 78 63 85 76 29 39 70
i231936|White|Benjamin|England|RB RM|179|21 81 68 49 75 75 81 77 68 71 1 4 2 28|78 77 33 50 41 44 64 83 77 64 79 82 82 81
i235790|Havertz|Kai|Germany|ST AM CM|179|23 81 69 79 77 80 48 72 69 75 -1 4 4 27|81 75 53 83 74 80 81 84 75 68 76 43 47 60
i251566|Gabriel Martinelli||Brazil|LW LM|179|24 80 88 76 74 82 46 69 90 70 1 3 4 25|72 77 68 62 73 78 74 83 63 85 64 39 44 80
i254796|Madueke|Noni|England|RW RM|179|27 80 88 75 74 83 45 69 89 73 -1 3 4 24|55 74 65 75 74 75 76 76 67 81 67 45 45 67
i230666|Gabriel Jesus||Brazil|ST AM|179|12 79 78 79 74 84 39 68 80 61 1 3 4 29|76 73 54 75 75 80 75 83 65 88 66 32 30 82
i278773|Lewis-Skelly|Myles|England|LB DM CM|179|14 78 71 60 75 77 76 77 72 72 -1 3 3 19|73 73 45 55 62 55 74 83 78 68 75 77 78 80
i256958|Fábio Vieira||Portugal|AM RW CM RM|179|18 78 75 74 79 79 57 57 75 75 -1 3 3 26|46 76 72 72 76 74 76 57 48 85 78 59 60 58
i264846|Cristhian Mosquera||Spain|CB RB|186|20 78 74 48 65 66 79 77 73 79 1 3 2 22|77 59 38 49 49 39 56 84 74 64 70 78 80 80
i242656|Meslier|Illan|France|GK|189|22 71 37 70 68 71 38 70 37 40 -1 3 1 26|15 18 10 11 17 11 12 54 51 42 50 19 17 27 69 70 71 70 68`,
AVL: `i202811|Martínez|Emiliano|Argentina|GK|189|1 85 50 81 82 85 50 85 50 40 1 4 1 33|26 22 20 43 16 16 22 78 78 54 59 21 20 40 83 81 85 85 82
i248465|Maatsen|Ian|Holland|LB LM|179|3 79 87 65 75 81 73 63 88 74 -1 2 3 24|58 77 62 45 68 64 71 70 52 86 70 76 72 73
i241464|Pau Torres||Spain|CB|186|4 81 66 41 75 69 83 74 66 71 -1 2 2 29|83 64 54 42 40 31 74 83 74 53 80 82 83 73
i221660|Lindelöf|Victor|Sweden|CB|186|5 77 50 51 71 68 77 71 51 55 1 4 2 32|76 62 53 60 52 42 67 84 75 56 78 77 78 78
i227174|Cash|Matty|Poland|RB RM|179|2 81 70 67 75 76 78 76 69 86 1 3 2 29|72 83 58 61 64 66 75 76 68 69 71 79 80 84
i236987|Kamara|Boubacar|France|DM CM|179|8 84 64 56 78 78 83 78 62 78 1 3 3 26|72 67 52 63 63 47 66 77 77 66 85 85 86 80
i257057|Onana|Amadou|Belgium|DM CM|179|6 81 73 68 74 74 81 82 64 76 1 4 3 25|81 64 52 50 69 65 72 86 84 49 78 83 82 83
i226162|Buendía|Emiliano|Argentina|LM AM LW CM|179|10 80 65 78 81 84 66 60 69 66 1 4 4 29|75 79 75 62 82 79 83 67 47 85 77 60 68 82
i276694|Manzambi|Johan|Switzerland|CM DM AM|179|11 80 71 74 73 83 70 71 77 77 1 3 4 20|63 58 48 54 73 74 59 76 70 84 78 76 75 67
i210881|McGinn|John|Scotland|RM LM AM RW|179|9 83 69 80 81 82 78 84 69 92 -1 2 3 31|57 82 61 65 82 79 81 74 79 77 80 79 82 87
i221697|Watkins|Ollie|England|ST|179|7 83 78 82 72 78 51 76 78 81 1 4 3 30|86 67 63 74 76 85 74 88 73 78 64 55 46 76
i200110|Bizot|Marco|Holland|GK|189|13 77 45 74 71 77 44 78 45 31 1 2 1 35|16 20 15 36 14 15 20 65 63 50 33 17 12 39 77 74 77 78 71
i259584|Ruggeri|Matteo|Italy|LB LM|179|15 78 78 61 74 71 73 75 79 82 -1 2 3 24|69 79 50 40 55 61 73 80 71 63 74 72 76 77
i273463|João Gomes||Brazil|DM CM|179|16 78 54 66 74 75 76 76 56 83 1 3 3 25|68 64 73 69 65 64 72 69 68 74 77 77 80 88
i229880|Wan-Bissaka|Aaron|Congo DR|RB RM|179|17 78 79 51 68 73 76 73 79 75 1 2 3 28|56 72 45 44 44 46 72 75 71 69 58 78 77 73
i199189|Barkley|Ross|England|CM AM DM|179|19 77 53 77 78 77 65 66 52 54 1 5 4 32|69 73 73 65 79 76 74 68 70 60 79 66 70 71
i229906|Bailey|Leon|Jamaica|RM RW|179|21 77 86 73 73 82 38 58 88 52 -1 2 4 29|57 74 72 71 72 73 76 75 61 91 65 28 34 55
i268438|Garnacho|Alejandro|Argentina|LM LW|179|23 77 86 77 72 79 37 53 88 69 1 4 3 22|44 75 63 69 78 77 75 55 39 87 66 40 37 66
i231352|Abraham|Tammy|England|ST|179|24 77 72 76 65 72 36 72 71 60 1 3 3 28|78 53 55 79 68 76 55 87 79 54 53 25 29 68
i212419|Mings|Tyrone|England|CB|186|27 77 57 44 67 61 76 77 49 55 -1 2 2 33|77 70 37 45 42 37 53 80 85 34 75 75 76 84
i255981|Suzuki|Zion|Japan|GK|189|12 76 55 75 76 76 56 74 55 23 1 3 1 24|12 12 11 18 8 6 13 74 78 59 33 7 20 26 76 75 76 74 76
i264209|Bogarde|Lamare|Holland|DM CM RB|179|14 74 66 53 67 70 72 69 65 67 1 4 2 22|60 53 43 55 58 44 58 70 70 58 73 73 75 71
i82968|Alysson||Brazil|RM RW|179|18 70 76 65 65 73 34 60 75 63 -1 3 4 20|49 68 58 59 66 65 63 64 60 72 60 26 37 57
i77524|Cissé|Modou Kéba|Senegal|CB|186|20 68 69 38 53 53 69 69 71 69 1 2 2 21|70 37 34 46 36 38 33 76 70 58 61 68 72 65
i82350|Hemmings|George|England|DM CM AM|179|22 65 68 51 64 67 61 63 69 63 -1 4 3 19|57 60 43 45 56 44 64 67 65 70 66 62 64 58
i76255|Jimoh-Aloba|Jamaldeen|England|AM LM RM CM|179|25 65 82 60 61 67 40 57 84 53 1 3 3 19|46 57 54 52 58 62 56 68 64 77 60 40 41 43`,
CHE: `i228789|Robert Sánchez||Spain|GK|189|1 80 53 78 78 81 53 79 53 40 1 3 1 28|15 13 13 17 12 12 13 74 77 45 50 15 17 35 81 78 81 79 78
i258371|Pep Chavarría||Spain|LB LM|179|3 79 86 70 74 75 74 77 84 86 -1 1 3 28|60 74 60 46 78 63 72 80 74 72 70 75 78 72
i244067|Lacroix|Maxence|France|CB|186|4 82 86 45 61 67 83 82 78 79 1 2 2 26|79 46 33 44 42 35 57 83 83 63 73 84 84 83
i262859|Colwill|Levi|England|CB|186|5 80 68 43 71 71 81 78 66 69 -1 3 2 23|79 65 36 40 40 38 67 84 79 60 72 81 81 84
i238074|James|Reece|England|RB DM CM|179|2 84 76 71 83 78 83 82 75 68 1 4 3 26|77 88 83 65 70 67 83 88 87 66 82 85 84 83
i256079|Caicedo|Moisés|Ecuador|DM CM|179|8 86 69 68 77 81 84 82 73 91 1 3 3 24|70 65 55 55 80 59 75 79 76 80 82 88 86 88
i263370|Barco|Valentín|Argentina|CM DM|179|6 79 77 52 81 80 73 63 78 81 -1 3 3 22|50 79 68 70 52 46 77 61 48 85 81 76 79 80
i260247|Rogers|Morgan|England|AM LM CM LW|179|11 84 76 82 82 84 67 78 74 87 1 4 4 24|64 78 79 67 85 82 82 78 77 77 80 68 72 70
i247090|Fernández|Enzo|Argentina|CM DM AM|179|9 86 68 78 86 83 74 76 67 88 1 4 3 25|71 81 76 84 75 78 84 74 67 75 89 76 77 83
i257534|Palmer|Cole|England|AM RM CM RW|179|10 85 75 83 85 85 50 64 76 79 -1 3 4 24|60 85 81 90 83 82 85 71 60 78 85 50 50 55
i252042|João Pedro||Brazil|ST AM|179|7 83 77 83 74 84 38 74 77 75 1 4 4 24|81 66 54 86 74 86 73 87 75 77 72 38 27 69
i270821|Penders|Mike|Belgium|GK|189|13 78 31 77 80 78 33 75 31 26 -1 2 1 21|27 12 27 15 9 8 21 68 72 32 62 9 10 30 80 77 78 75 80
i238616|Pedro Neto||Portugal|RM LM RW LW|179|15 81 91 76 77 82 40 70 92 81 -1 4 4 26|50 82 75 65 75 77 79 74 64 88 66 40 40 68
i76687|Estêvão||Brazil|RM RW|179|16 80 89 76 75 84 33 57 89 67 -1 3 4 19|52 77 71 73 75 77 78 66 49 91 69 34 34 62
i186146|Welbeck|Danny|England|ST|179|17 80 54 82 73 77 45 77 54 68 1 4 3 35|80 70 81 75 77 84 71 81 81 65 65 40 40 78
i259307|Gusto|Malo|France|RB CM|179|19 79 82 55 75 79 75 73 85 81 1 3 3 23|62 80 50 53 53 50 76 78 68 84 74 77 77 76
i259197|Jackson|Nicolas|Senegal|ST|179|21 79 76 77 69 79 40 76 77 76 1 3 3 25|76 62 50 60 70 81 72 87 77 72 62 40 40 72
i248695|Fofana|Wesley|France|CB|186|23 79 77 41 62 71 80 77 76 67 1 3 2 25|77 42 44 46 38 38 50 81 80 65 69 82 81 83
i278339|Palestra|Marco|Italy|RB RM|179|24 78 90 65 69 80 70 81 90 85 1 4 3 21|67 74 42 54 61 67 68 88 81 82 66 68 76 72
i183711|Henderson|Jordan|England|DM CM|179|27 78 53 71 80 74 75 71 54 70 1 3 3 36|63 81 70 67 72 69 80 67 70 62 83 78 76 78
i272978|Hato|Jorrel|Holland|LB CB DM|179|12 78 85 42 70 74 76 74 86 69 -1 3 2 20|73 66 31 34 30 39 59 94 73 76 74 77 77 76
i263620|Lavia|Roméo|Belgium|DM CM|179|14 78 66 52 74 78 77 72 67 56 1 3 3 22|70 62 53 50 60 43 70 77 76 76 76 78 78 79
i258437|Emegha|Emanuel|Holland|ST|179|18 78 88 76 60 69 31 78 80 79 -1 5 3 23|77 47 53 68 69 79 63 91 82 69 52 35 21 64
i259031|Delap|Liam|England|ST|179|20 77 76 77 60 75 30 79 75 66 1 5 3 23|73 55 52 77 74 75 68 87 84 67 50 22 25 83
i222104|Adarabioyo|Tosin|England|CB|186|22 77 67 46 63 63 77 78 63 65 1 3 2 28|74 43 33 37 54 40 53 82 84 42 73 75 80 78
i248158|Slonina|Gabriel|United States|GK|189|25 68 43 64 63 70 45 65 43 35 1 2 1 22|11 10 12 13 10 10 11 63 70 50 30 13 11 40 70 64 70 65 63`,
EVE: `i204935|Pickford|Jordan|England|GK|189|1 85 57 80 89 87 57 82 57 40 -1 4 1 32|18 17 16 48 13 19 18 75 72 59 61 26 20 45 84 80 87 82 89
i244380|Mykolenko|Vitaliy|Ukraine|LB LM|179|3 77 73 55 70 71 75 72 72 84 -1 2 2 27|65 74 42 50 59 44 74 74 69 66 69 76 77 64
i202695|Tarkowski|James|England|CB|186|4 80 41 47 64 59 81 84 39 68 1 4 2 33|82 59 53 52 38 40 54 81 90 52 73 78 82 89
i247649|Branthwaite|Jarrad|England|CB|186|5 79 71 40 62 59 80 76 65 65 -1 5 2 24|80 45 24 42 33 35 52 78 82 34 69 78 81 75
i243657|Garner|James|England|DM RB CM|179|2 82 64 71 82 77 80 77 65 88 1 3 3 25|68 86 78 66 77 63 84 72 70 69 81 85 82 80
i210697|Nørgaard|Christian|Denmark|DM CM|179|8 79 44 65 75 71 77 76 48 75 1 3 3 32|69 73 65 62 64 63 75 69 75 61 80 82 78 79
i253054|Hackney|Hayden|England|CM DM AM|179|6 77 67 68 74 77 70 74 65 85 1 3 3 24|55 63 60 59 70 68 67 66 67 73 78 72 72 82
i261188|Ndiaye|Iliman|Senegal|LM RM LW RW|179|10 82 86 77 74 86 44 65 87 76 1 4 4 26|59 75 55 83 72 79 76 76 66 84 67 49 39 47
i237386|Dewsbury-Hall|Kiernan|England|AM CM DM|179|11 81 68 77 82 81 70 71 69 75 -1 3 3 27|65 79 70 65 74 80 82 71 66 79 82 71 73 77
i251421|Johnson|Brennan|Wales|RW RM LW LM|179|9 78 85 76 73 77 43 58 87 74 1 4 3 25|58 77 60 67 70 81 73 70 52 77 63 23 45 48
i251892|Beto||Guinea-Bissau|ST|179|7 77 74 77 60 69 25 83 73 70 1 3 3 28|80 52 51 71 69 77 62 92 91 51 58 18 20 76
i232284|Travers|Mark|Republic of Ireland|GK|189|13 72 41 69 69 74 40 72 41 30 1 2 1 27|15 16 14 18 13 14 14 61 60 39 44 13 15 23 73 69 74 72 69
i266609|Iroegbunam|Tim|England|DM CM|179|15 76 65 58 68 74 75 72 66 71 1 4 3 23|68 56 41 56 53 57 58 75 73 64 73 78 77 72
i253510|O’Brien|Jake|Republic of Ireland|RB CB RM|179|16 76 75 50 67 62 76 80 68 71 1 3 2 25|80 67 50 44 52 38 62 88 85 44 65 75 76 77
i276295|Barry|Thierno|France|ST|179|17 76 80 75 65 73 25 73 77 66 1 4 3 23|74 55 55 70 68 76 68 87 79 66 57 14 18 61
i207599|Keane|Michael|England|CB|186|19 76 42 58 62 59 77 76 45 63 1 3 2 33|78 57 33 48 51 59 53 78 81 50 71 75 77 78
i256402|Alcaraz|Carlos|Argentina|AM CM DM|179|21 75 71 71 73 78 46 63 73 69 1 3 4 23|65 69 72 66 69 72 72 68 54 83 73 43 45 78
i259714|Röhl|Merlin|Germany|AM CM DM|179|23 74 76 65 71 75 63 66 77 67 1 4 3 24|61 66 55 52 63 66 70 75 68 70 68 68 66 56
i279497|Dibling|Tyler|England|RM AM RW|179|24 74 76 67 71 77 38 64 76 67 -1 3 3 20|41 75 53 61 64 69 73 63 67 76 64 44 38 55
i74413|Armstrong|Harrison|England|CM DM AM|179|27 73 67 64 72 72 69 71 66 71 1 3 2 19|60 69 54 50 65 63 71 70 69 67 73 70 71 74
i71998|George|Tyrique|England|LM RM ST LW|179|12 72 78 67 67 74 37 55 78 66 1 4 4 20|60 68 58 55 68 66 69 67 50 78 63 35 35 50
i257896|Patterson|Nathan|Scotland|RB|179|14 71 68 46 66 69 72 67 68 57 1 2 2 24|65 72 54 35 41 41 64 71 68 68 63 72 74 74
i70448|Aznou|Adam|Morocco|LB|179|18 67 76 52 63 70 65 49 77 48 -1 3 3 20|56 69 35 48 57 48 60 62 47 71 60 66 67 52
i225650|King|Tom|Wales|GK|189|20 64 40 63 61 64 42 63 40 32 1 3 1 31|18 9 7 26 17 6 9 66 73 39 43 13 17 23 64 63 64 63 61`,
LIV: `i212831|Alisson||Brazil|GK|189|1 87 50 87 82 86 50 86 50 32 1 3 1 33|29 17 18 23 14 13 19 79 78 40 58 11 19 27 85 87 86 86 82
i260908|Kerkez|Milos|Hungary|LB LM|179|3 81 84 59 75 78 76 79 88 90 -1 3 3 22|60 80 52 50 53 53 77 74 73 83 68 78 77 83
i203376|van Dijk|Virgil|Holland|CB|186|4 88 70 60 72 70 89 85 66 73 1 3 2 35|91 53 70 62 64 52 60 90 92 47 83 88 90 80
i253163|Araujo|Ronald|Uruguay|CB RB|186|5 80 79 54 64 59 78 81 73 69 1 3 2 27|81 56 45 43 35 58 47 91 85 54 66 78 79 81
i253149|Frimpong|Jeremie|Holland|RB RM RW|179|11 81 94 62 74 82 72 62 95 82 1 3 3 25|54 81 47 55 53 65 77 68 47 89 66 75 71 74
i246104|Gravenberch|Ryan|Holland|DM CM|179|6 85 79 76 81 83 80 80 76 85 1 4 4 24|67 74 70 58 80 76 76 80 79 70 84 88 82 76
i239837|Mac Allister|Alexis|Argentina|CM DM|179|10 84 61 81 83 82 77 74 62 81 1 3 3 27|65 79 82 86 85 77 83 70 68 80 84 79 80 82
i236772|Szoboszlai|Dominik|Hungary|AM RB DM CM|179|2 86 82 83 86 84 74 77 79 93 1 4 4 25|65 87 89 84 87 79 88 76 69 72 86 75 77 75
i256630|Wirtz|Florian|Germany|AM LM CM LW|179|8 86 77 79 86 88 54 61 78 85 1 4 4 23|43 85 78 70 79 81 83 60 52 88 85 55 49 55
i233731|Isak|Alexander|Sweden|ST|179|9 86 81 87 72 82 39 72 85 75 1 4 4 26|82 68 64 86 83 87 75 89 75 69 60 38 34 58
i257289|Ekitiké|Hugo|France|ST AM|179|7 85 86 83 72 84 33 73 85 78 1 3 4 24|79 63 54 68 78 86 73 85 70 70 62 23 35 70
i262621|Mamardashvili|Giorgi|Georgia|GK|189|13 83 48 81 75 83 47 82 48 45 -1 3 1 25|14 13 10 11 7 9 11 71 74 40 45 18 12 25 82 81 83 82 75
i242516|Gakpo|Cody|Holland|LM ST LW|179|15 82 77 83 80 81 47 74 77 76 1 4 4 27|81 82 76 80 83 81 82 88 76 70 75 45 48 63
i235805|Chiesa|Federico|Italy|RM ST RW|179|16 80 87 79 75 83 44 68 88 63 1 4 4 28|53 75 62 62 79 79 78 74 67 88 74 46 44 74
i264298|Bradley|Conor|Northern Ireland|RB RM|179|17 79 79 62 71 75 76 73 79 80 1 3 3 23|65 77 43 52 56 62 60 76 65 72 68 76 78 84
i76042|Víctor Muñoz||Spain|LM LW RW RM|179|19 79 94 74 70 80 50 65 92 84 1 3 3 23|56 74 57 59 74 75 66 71 52 87 64 50 55 74
i225100|Gomez|Joe|England|CB RB LB|186|21 79 70 29 70 71 80 73 69 57 1 3 3 29|76 73 29 26 22 20 55 83 78 61 75 79 81 78
i232487|Endo|Wataru|Japan|DM CM|179|23 78 56 68 71 74 78 71 61 69 1 4 3 33|77 58 49 62 70 67 66 83 67 68 78 78 78 82
i246174|Elliott|Harvey|England|AM CM RW|179|24 77 72 71 76 81 50 44 76 51 -1 3 3 23|40 77 62 59 76 68 71 48 33 90 72 52 54 61
i278903|Jacquet|Jérémy|France|CB|186|27 77 64 38 61 62 77 77 57 66 1 2 2 21|78 45 28 42 36 36 47 82 81 52 68 72 80 79
i232223|Tsimikas|Kostas|Greece|LB LM|179|12 76 78 56 73 73 74 72 79 69 -1 3 3 30|66 76 68 54 61 48 78 77 69 77 72 76 74 80
i80376|Ngumoha|Rio|England|LM LW|179|14 75 90 71 68 79 37 49 92 65 1 3 4 18|38 72 52 64 69 72 75 56 44 87 55 36 39 39
i253428|Jaroš|Vítězslav|Czech Republic|GK|189|18 72 39 70 71 73 39 71 39 40 1 3 1 25|11 12 19 17 13 11 20 58 58 50 49 12 12 23 72 70 73 71 71
i271975|Stefan Bajcetic||Spain|DM CM CB|179|20 72 69 52 67 73 71 62 67 42 1 3 3 21|54 55 49 48 53 50 59 66 68 69 71 74 73 72
i70824|Leoni|Giovanni|Italy|CB|186|22 71 57 30 54 58 72 68 55 53 1 4 2 19|71 39 25 27 22 25 45 76 75 51 60 72 72 68
i70994|Koumas|Lewis|Wales|LM RM LW RW|179|25 69 80 67 62 71 33 65 82 69 1 4 3 20|60 63 54 63 65 65 66 75 60 81 55 27 31 70`,
MCI: `i230621|Donnarumma|Gianluigi|Italy|GK|189|1 89 46 83 72 90 46 88 46 41 1 3 1 27|12 12 14 24 18 12 12 71 75 57 38 26 14 30 90 83 90 88 72
i251517|Gvardiol|Joško|Croatia|CB LB|186|3 85 78 70 76 77 85 82 77 76 -1 5 3 24|84 73 59 61 74 65 74 90 82 69 78 85 85 86
i239818|Rúben Dias||Portugal|CB|186|4 87 58 44 69 69 87 83 55 69 1 4 2 29|85 56 48 45 38 33 59 84 87 62 79 87 88 88
i241159|Guéhi|Marc|England|CB|186|5 85 69 46 70 72 85 82 68 76 1 5 2 26|82 60 32 49 39 44 67 92 83 62 78 86 85 82
i253124|Matheus Nunes||Portugal|RB CM|179|2 83 87 70 80 79 78 75 83 83 1 3 3 28|66 81 58 67 68 69 78 79 70 73 80 79 81 76
i237692|Foden|Phil|England|AM CM RW RM|179|47 84 77 82 82 88 57 53 78 77 -1 2 4 26|47 80 74 64 83 82 87 55 36 92 81 59 59 65
i254243|Anderson|Elliot|England|DM CM|179|8 84 68 71 83 82 81 78 67 90 1 4 3 23|76 82 67 72 68 70 83 77 69 76 84 82 84 86
i277427|O’Reilly|Nico|England|LB CM DM|179|6 83 83 70 78 79 81 81 79 82 -1 2 3 21|82 79 59 63 68 67 75 91 81 68 76 79 82 78
i241236|Semenyo|Antoine|Ghana|RW LW RM LM|179|10 85 82 85 79 84 46 80 80 84 1 5 3 26|66 79 75 78 84 86 78 81 77 78 72 38 52 80
i239085|Haaland|Erling|Norway|ST|179|9 91 87 92 71 80 47 89 81 80 -1 3 3 26|85 58 62 89 83 96 77 93 93 66 66 43 47 88
i251570|Cherki|Rayan|France|RW RM AM CM|179|11 86 74 79 85 91 41 67 76 71 -1 5 5 23|38 84 74 68 78 79 88 64 67 87 83 40 48 63
i215316|Rulli|Gerónimo|Argentina|GK|189|7 80 56 77 80 85 54 75 56 41 1 3 1 34|12 12 20 24 17 15 19 72 73 58 50 21 13 26 81 77 85 75 80
i246420|Doku|Jérémy|Belgium|LW LM RW RM|179|13 84 91 75 78 88 40 72 95 70 1 4 4 24|40 81 55 64 74 75 83 75 76 93 69 36 45 62
i206517|Grealish|Jack|England|LM LW|179|15 82 69 76 82 86 53 67 70 68 1 3 4 30|48 82 74 58 79 77 83 64 67 84 79 49 54 65
i256675|Marmoush|Omar|Egypt|LW ST LM AM|179|16 82 87 83 76 83 34 69 86 73 1 3 4 27|69 71 82 79 83 83 79 79 66 76 67 34 30 71
i277031|Khusanov|Abdukodir|Uzbekistan|CB|186|17 82 88 39 64 68 83 80 86 74 1 3 2 22|78 53 40 46 36 34 54 91 80 66 70 84 83 84
i255069|Nico González||Spain|DM CM|179|19 81 65 70 79 77 78 77 67 76 1 2 3 24|69 73 59 60 68 70 75 75 74 63 81 80 79 85
i242641|Aït-Nouri|Rayan|Algeria|LB LM|179|21 81 84 52 76 84 77 69 85 78 -1 3 5 25|66 80 58 42 48 50 72 78 64 81 71 78 80 69
i207410|Kovačić|Mateo|Croatia|CM DM AM|179|23 81 57 74 80 81 73 68 62 63 1 4 3 32|42 73 70 59 85 68 78 59 67 69 82 76 77 77
i270409|Savinho||Brazil|RW LW RM LM|179|24 80 87 72 76 84 34 52 89 67 -1 2 4 22|45 79 55 62 71 73 81 59 43 90 70 30 39 56
i271574|Lewis|Rico|England|RB LB CM DM|179|27 77 75 55 74 79 74 58 76 67 1 3 3 21|62 76 42 50 51 53 62 65 47 84 74 75 76 70
i76624|Vitor Reis||Brazil|CB|186|12 76 73 33 60 68 76 75 70 70 1 3 2 20|78 28 33 45 33 29 42 85 77 64 72 76 76 75
i276528|Echeverri|Claudio|Argentina|AM ST|179|14 73 86 67 70 79 38 49 88 60 1 3 3 20|40 70 69 52 69 67 78 54 41 92 69 39 44 54
i75148|Bah|Juma|Sierra Leone|CB|186|18 73 65 25 53 54 73 75 56 66 1 2 2 20|72 46 23 34 19 19 33 79 81 45 56 73 75 71
i253052|Kaboré|Issa|Burkina Faso|RB RM|179|20 72 86 44 64 72 66 74 84 72 1 3 2 25|64 68 40 41 44 42 60 82 74 79 60 65 67 76
i204246|Bettinelli|Marcus|England|GK|189|22 69 30 69 69 69 30 70 30 25 1 3 1 34|13 13 13 17 12 12 13 56 60 35 42 15 18 30 69 69 69 70 69`,
MUN: `i254803|Lammens|Senne|Belgium|GK|189|1 82 45 83 77 83 45 82 45 35 1 4 1 24|14 14 11 11 8 10 12 72 79 52 50 18 15 34 80 83 83 82 77
i205988|Shaw|Luke|England|LB DM|179|3 79 66 58 78 75 79 80 68 80 -1 2 3 31|75 81 67 38 56 50 80 81 77 60 77 79 80 85
i239301|Martínez|Lisandro|Argentina|CB|186|4 82 66 59 76 75 82 75 67 55 -1 3 3 28|77 72 55 55 64 52 74 88 76 69 80 84 82 92
i235243|de Ligt|Matthijs|Holland|CB|186|5 82 60 59 66 67 82 81 53 60 1 3 2 27|85 55 55 40 66 50 48 85 89 52 75 83 81 85
i236401|Mazraoui|Noussair|Morocco|RB CB|179|2 80 74 64 76 78 78 71 75 73 1 3 3 28|73 79 42 53 61 65 69 79 69 76 74 80 77 71
i216393|Tielemans|Youri|Belgium|CM DM AM|179|6 85 53 79 85 80 76 70 51 78 1 4 4 29|70 80 78 75 76 77 84 68 69 61 88 76 78 64
i269136|Mainoo|Kobbie|England|DM CM|179|10 81 66 70 77 83 78 75 66 78 1 3 3 21|68 70 55 64 65 74 77 75 74 80 78 79 81 75
i240243|Matheus Cunha||Brazil|LM AM ST LW|179|11 84 77 86 79 84 44 73 78 82 1 4 4 27|68 79 70 76 93 84 83 77 68 76 75 42 41 74
i212198|Bruno Fernandes||Portugal|AM CM|179|8 89 67 85 92 85 68 75 68 95 1 4 4 31|69 89 86 91 85 82 87 70 61 78 94 64 73 85
i243014|Mbeumo|Bryan|Cameroon|RM RW ST|179|9 84 89 83 78 86 49 75 90 84 -1 2 4 27|63 83 72 85 77 85 84 81 71 90 66 52 41 74
i231677|Rashford|Marcus|England|LW LM ST|179|7 82 92 83 78 81 33 68 90 70 1 3 5 28|71 82 79 84 80 82 80 85 71 79 72 27 29 52
i193331|Darlow|Karl|Wales|GK|189|13 76 48 74 70 77 47 75 48 44 1 2 1 35|19 12 16 19 11 14 19 67 64 64 43 26 11 35 76 74 77 75 70
i260592|Šeško|Benjamin|Slovenia|ST|179|15 82 85 82 67 78 46 77 80 75 1 4 4 23|83 56 56 75 77 84 69 92 82 70 59 39 42 65
i203263|Maguire|Harry|England|CB|186|16 82 35 57 69 65 83 83 37 66 1 3 2 33|87 51 46 68 50 48 63 81 90 33 82 82 84 87
i273018|Andrey Santos||Brazil|CM DM|179|17 80 69 70 76 79 80 78 70 83 1 3 3 22|81 66 52 54 72 71 68 84 75 77 79 80 82 78
i254088|Amad||Côte d Ivoire|RM RB RW|179|19 79 83 75 74 83 54 53 88 77 -1 4 4 24|53 75 60 67 73 76 79 65 45 91 70 59 57 42
i277432|Dorgu|Patrick|Denmark|LM LB|179|21 78 86 73 72 77 72 73 84 77 -1 2 3 21|67 77 52 57 69 73 68 82 74 73 67 73 71 64
i234574|Diogo Dalot||Portugal|RB LB RM LM|179|23 78 78 63 73 74 74 78 79 83 1 4 4 27|71 74 52 47 68 54 75 83 73 69 72 76 75 82
i233064|Mount|Mason|England|AM LM CM LW|179|24 78 66 76 80 79 62 61 66 61 1 4 3 27|55 80 82 69 78 75 81 63 56 74 79 63 69 73
i269087|Yoro|Leny|France|CB|186|27 78 69 41 60 65 79 73 68 69 1 3 2 20|76 47 32 40 37 38 37 81 74 55 58 80 81 73
i253306|Ugarte|Manuel|Uruguay|DM CM|179|12 77 59 64 71 73 76 75 62 68 1 3 3 25|60 62 58 62 65 64 70 71 74 68 75 81 79 87
i250961|Zirkzee|Joshua|Holland|ST|179|14 77 67 76 73 80 42 75 68 69 1 3 4 25|73 64 66 77 74 77 69 84 84 66 72 40 36 60
i75087|Heaven|Ayden|England|CB|186|18 75 69 31 59 67 76 74 69 67 -1 3 2 19|74 43 33 41 31 27 48 82 77 61 60 74 75 73
i268439|Collyer|Toby|England|DM CM|179|20 70 67 50 69 68 67 69 66 67 1 5 2 22|56 65 48 50 52 41 70 68 70 67 72 69 68 71
i273599|Amass|Harry|England|LB LM CM LW|179|22 69 77 42 62 70 65 59 76 65 -1 4 3 19|63 68 34 42 40 35 60 71 56 77 56 65 66 58
i163264|Heaton|Tom|England|GK|189|25 67 37 66 65 67 37 68 37 20 1 3 1 40|16 17 13 24 12 12 22 60 63 50 45 24 15 31 68 66 67 68 65`,
NEW: `i203841|Pope|Nick|England|GK|189|1 78 45 77 64 80 44 76 45 34 1 3 1 34|11 11 12 22 15 14 13 67 71 34 49 23 15 35 78 77 80 76 64
i266127|Hall|Lewis|England|LB|179|3 83 78 64 81 82 80 68 79 78 -1 3 3 21|64 85 72 55 66 60 82 75 64 82 78 83 84 62
i210047|Schär|Fabian|Switzerland|CB|186|4 81 49 68 76 73 83 76 48 65 1 3 2 34|82 67 69 78 74 60 65 79 79 51 83 83 84 80
i256261|Thiaw|Malick|Germany|CB|186|5 81 70 47 70 71 82 80 68 76 1 4 2 25|82 55 44 64 46 43 58 87 83 54 78 82 82 77
i262118|Livramento|Tino|England|RB LB RM LM|179|2 81 82 51 73 79 78 73 79 78 1 4 3 23|67 79 51 41 46 49 81 77 69 76 62 80 80 75
i234742|Barnes|Harvey|England|LW RW LM RM|179|8 80 82 81 75 81 43 66 79 74 1 4 3 28|46 75 69 65 83 82 79 68 67 76 68 43 43 53
i223334|Joelinton||Brazil|CM DM|179|6 80 68 72 76 79 82 90 66 89 1 3 3 30|82 73 57 61 63 73 63 90 90 64 77 84 84 91
i246923|Ramsey|Jacob|England|CM LW AM LM|179|10 78 78 75 76 81 69 71 77 74 1 4 3 25|56 71 58 57 75 77 73 73 69 82 76 71 74 73
i206085|Murphy|Jacob|England|RW RM|179|11 79 76 77 78 79 60 66 75 76 1 4 3 31|43 84 67 65 74 78 83 63 66 74 70 65 65 56
i254022|Woltemade|Nick|Germany|ST AM|179|9 80 67 80 72 81 41 77 64 76 1 3 4 24|80 58 52 77 72 82 69 85 83 69 68 35 44 63
i234824|Wissa|Yoane|Congo DR|ST|179|7 80 80 81 70 78 31 70 80 77 1 3 3 29|81 72 54 79 76 82 57 85 66 82 61 31 24 67
i258936|Horníček|Lukáš|Czech Republic|GK|189|13 77 28 76 74 78 28 76 28 21 1 2 1 24|11 12 14 10 8 7 12 58 64 38 11 9 11 21 76 76 78 76 74
i251809|Botman|Sven|Holland|CB|186|15 81 56 37 62 65 82 80 48 64 -1 3 2 26|81 43 28 37 37 24 46 82 86 50 75 80 82 83
i257470|Elanga|Anthony|Sweden|RW RM|179|16 79 94 70 74 80 39 65 93 75 1 5 3 24|67 79 66 56 67 72 79 82 68 85 64 31 38 40
i198032|Burn|Dan|England|CB LB|186|17 79 42 36 66 63 79 84 34 71 -1 3 2 34|79 67 46 46 29 26 46 71 90 32 68 77 80 86
i71418|Touré|Bazoumana|Côte d Ivoire|LW LM AM CM|179|19 78 91 70 71 82 29 52 91 66 -1 3 4 20|50 76 47 62 64 72 72 67 50 88 69 21 35 35
i274246|Miley|Lewis|England|CM RB DM RM|179|21 77 68 66 76 75 76 69 68 74 1 4 3 20|71 75 59 49 69 65 76 78 73 66 76 79 75 50
i257345|Dedić|Amar|Bosnia and Herzegovina|RB|179|23 76 83 62 72 80 68 78 84 88 1 4 3 24|60 73 61 44 65 60 68 79 71 82 72 69 73 84
i237329|Willock|Joe|England|CM AM|179|24 76 75 72 74 78 72 68 74 70 1 3 3 27|70 67 58 62 67 74 70 75 65 72 74 76 75 70
i270519|Osula|William|Denmark|ST|179|27 75 88 73 60 76 25 71 87 70 1 4 3 23|71 58 45 68 65 76 67 89 77 70 44 20 17 55
i77152|Steur|Sean|Holland|CM DM AM|179|12 72 71 53 71 75 64 67 75 73 1 4 3 18|46 62 55 56 52 51 67 65 67 77 70 69 66 58
i75734|Bamba|Aladji|France|CM DM|179|14 72 59 57 67 70 67 75 58 73 1 3 2 20|65 56 38 44 57 53 52 74 79 52 73 69 69 66
i72022|Jaouen|Ewen|France|GK|189|18 70 28 70 68 70 32 70 28 28 1 2 1 20|11 12 13 31 8 9 12 62 75 37 18 13 14 28 71 70 70 70 68
i71236|Park Seung Soo||Korea Republic|LW LM|179|20 62 87 58 53 65 26 52 88 57 1 3 3 19|47 52 52 56 59 55 58 64 53 76 43 25 22 40
i72281|Shahar|Leo|England|RB RM|179|22 60 69 42 55 60 56 51 70 51 1 3 2 19|46 60 50 47 40 39 59 52 50 75 51 56 58 52
i77791|Neave|Sean|England|ST AM|179|25 59 65 60 53 60 22 50 64 53 1 3 2 19|54 50 52 58 57 61 50 58 55 66 46 15 23 33`,
NFO: `i199641|Sels|Matz|Belgium|GK|189|1 81 42 79 78 82 44 81 42 26 1 2 1 34|14 16 17 22 18 16 17 65 65 36 53 17 15 29 82 79 82 81 78
i224656|Aina|Ola|Nigeria|RB LB|179|3 79 87 62 71 74 77 75 87 77 1 4 3 29|68 76 48 49 73 54 60 84 75 68 67 78 78 72
i278016|Murillo||Brazil|CB|186|4 82 79 55 67 71 82 83 81 70 -1 3 2 24|79 55 56 57 65 46 64 95 90 65 78 83 82 81
i270531|Diomande|Ousmane|Côte d Ivoire|CB|186|5 81 80 26 52 70 80 88 78 80 1 3 2 22|79 28 24 39 22 20 25 93 92 63 73 77 83 85
i243057|Williams|Neco|Wales|LB RB|179|2 80 71 50 73 75 79 72 70 85 1 4 2 25|72 81 55 45 47 45 70 82 64 73 69 79 80 75
i233195|Schlager|Xaver|Austria|DM CM|179|8 78 66 69 72 76 74 78 68 77 -1 3 3 28|54 59 60 56 74 66 73 78 77 73 77 77 74 81
i237819|Domínguez|Nicolás|Argentina|DM CM LM LW|179|6 78 67 65 75 76 76 74 67 78 1 4 3 28|68 73 52 51 67 63 76 72 67 82 77 78 80 88
i240740|Hudson-Odoi|Callum|England|LM LW|179|10 78 77 75 75 80 50 63 78 71 1 3 4 25|52 76 70 60 80 75 80 69 62 76 70 47 53 53
i236015|Gibbs-White|Morgan|England|AM CM|179|11 83 75 78 83 85 63 74 76 86 1 3 4 26|80 81 79 75 76 78 81 89 67 83 82 61 60 72
i257980|Ndoye|Dan|Switzerland|LM RM LW RW|179|9 77 88 72 70 79 62 65 86 67 1 3 3 25|53 75 57 60 68 75 74 73 65 78 63 62 67 59
i192123|Wood|Chris|New Zealand|ST|179|7 81 53 82 67 71 40 80 55 69 1 3 2 34|87 52 65 85 75 84 70 87 87 49 60 40 30 76
i234724|John Victor||Brazil|GK|189|13 71 36 67 66 76 38 68 36 19 1 1 1 30|11 12 10 19 9 9 10 61 69 25 29 9 10 21 74 67 76 68 66
i238095|Milenković|Nikola|Serbia|CB|186|15 80 53 46 62 60 81 84 54 74 1 3 2 28|83 64 29 34 54 38 43 79 90 35 66 80 81 85
i235173|Sangaré|Ibrahim|Côte d Ivoire|DM CM|179|16 78 58 66 73 72 77 82 62 69 1 4 3 28|71 66 62 64 66 59 68 75 87 54 76 78 79 85
i253444|Kalimuendo|Arnaud|France|ST LM RM AM|179|17 78 79 79 65 79 34 72 82 73 1 4 3 24|72 57 56 78 75 81 67 85 72 78 57 30 29 66
i79402|Igor Jesus||Brazil|ST|179|19 77 68 77 65 72 36 76 68 72 1 3 3 25|79 53 49 76 73 78 63 85 78 61 58 29 35 74
i260145|Hutchinson|Omari|England|RM AM RW|179|21 76 79 73 72 79 55 58 80 73 -1 3 3 22|49 75 64 63 76 73 78 62 51 83 68 53 57 58
i250789|Bakwa|Dilane|France|RM RW|179|23 76 87 72 72 77 30 64 88 66 -1 2 4 24|44 74 63 59 74 72 81 69 68 81 64 35 26 48
i74310|Savona|Nicolò|Italy|RB RM|179|24 75 68 53 69 69 74 71 68 67 1 4 2 23|71 75 41 42 46 51 69 78 72 60 65 72 74 74
i235642|Yates|Ryan|England|DM CM|179|27 75 47 61 67 67 75 75 50 66 1 3 2 28|72 60 49 55 59 60 66 74 75 55 70 75 75 87
i79629|Jair Cunha||Brazil|CB|186|12 75 67 38 59 58 74 79 64 66 1 4 2 21|75 51 32 49 33 31 55 84 86 44 63 72 74 75
i256008|Morato||Brazil|CB LB|186|14 75 53 37 57 60 75 80 52 62 -1 2 2 25|76 56 27 44 28 32 52 76 89 41 62 75 77 80
i256781|Netz|Luca|Germany|LB LM LW|179|18 73 71 49 70 73 70 66 75 66 -1 3 2 23|66 77 58 49 43 46 69 74 65 72 64 70 72 65
i264349|McAtee|James|England|RM AM RW CM|179|20 73 70 69 70 75 41 56 71 63 -1 3 3 23|42 70 56 58 69 71 67 57 57 77 67 33 42 43
i277552|Bindon|Tyler|New Zealand|CB|186|22 70 55 46 59 64 69 73 54 65 1 3 2 21|70 48 54 37 46 44 52 74 78 59 61 69 70 71
i241076|Benda|Steven|Germany|GK|189|25 68 36 65 63 70 37 66 36 30 1 3 1 27|12 8 11 12 12 5 8 53 53 30 30 13 9 36 68 65 70 66 63`,
TOT: `i220407|Dúbravka|Martin|Slovakia|GK|189|1 77 48 76 76 77 49 77 48 38 1 2 1 37|12 12 13 20 17 10 15 64 60 47 59 25 15 28 77 76 77 77 76
i264453|van de Ven|Micky|Holland|CB LB|186|3 81 90 60 65 72 80 81 84 71 -1 3 3 25|79 58 34 45 57 60 52 93 85 52 74 79 81 82
i236506|Senesi|Marcos|Argentina|CB|186|4 82 58 43 73 71 83 80 63 75 -1 4 3 29|79 63 32 40 52 32 65 89 79 63 84 83 84 85
i258908|van Hecke|Jan Paul|Holland|CB|186|5 81 54 47 75 70 82 80 53 74 1 3 2 26|78 58 60 55 50 35 71 87 81 48 83 83 81 83
i243576|Pedro Porro||Spain|RB RM|179|2 83 76 73 82 79 78 75 75 91 1 3 3 26|71 87 78 66 75 68 85 77 66 80 79 80 80 75
i220697|Maddison|James|England|CM AM|179|8 82 65 81 86 84 57 53 67 55 1 4 4 29|35 84 87 77 82 80 86 49 46 82 86 58 65 70
i241096|Tonali|Sandro|Italy|DM CM|179|6 85 79 74 82 80 81 84 78 89 1 4 3 26|70 78 81 64 77 69 75 83 82 76 83 84 82 84
i247394|Kulusevski|Dejan|Sweden|CM RW AM RM|179|10 81 69 79 83 84 63 70 70 62 -1 3 4 26|52 84 68 70 74 82 85 69 72 71 79 66 67 74
i245367|Simons|Xavi|Holland|AM LM LW ST|179|11 81 75 76 79 84 61 66 78 79 1 3 4 23|60 76 65 61 77 77 82 63 56 86 79 65 62 76
i225539|Solanke|Dominic|England|ST|179|9 79 70 79 66 76 42 75 68 66 1 2 3 28|82 55 53 82 71 80 57 86 79 67 60 43 35 75
i245155|Kudus|Mohammed|Ghana|RM RW ST AM|179|7 81 88 76 74 86 60 74 89 72 -1 3 4 26|55 78 58 68 74 76 74 74 77 86 68 59 66 68
i73580|Kinský|Antonín|Czech Republic|GK|189|13 77 45 76 76 78 45 76 45 20 1 4 1 23|14 13 14 15 6 6 13 63 60 39 45 11 10 24 77 76 78 76 76
i270857|Mateus Fernandes||Portugal|CM AM DM|179|15 80 67 73 79 80 75 73 67 87 1 4 4 22|56 77 70 64 78 69 79 67 65 84 80 76 80 79
i216267|Robertson|Andrew|Scotland|LB LM|179|16 80 72 62 78 76 77 73 73 75 -1 2 3 32|70 83 71 55 65 55 82 75 67 67 75 79 78 85
i259583|Udogie|Destiny|Italy|LB LM|179|17 79 88 64 73 77 75 75 86 75 -1 3 3 23|68 79 51 46 59 64 64 82 71 71 65 78 76 81
i259868|Sarr|Pape Matar|Senegal|CM DM|179|19 79 66 66 77 79 78 74 67 81 1 3 2 23|75 72 60 54 67 65 67 83 69 73 80 80 80 76
i227535|Bentancur|Rodrigo|Uruguay|DM CM|179|21 79 59 68 77 76 78 72 63 73 1 4 3 29|64 74 68 67 65 67 71 70 70 61 79 82 79 78
i237985|Danso|Kevin|Austria|CB|186|23 79 69 32 57 62 78 81 65 66 1 3 2 27|81 44 31 42 25 26 46 88 87 53 62 77 80 85
i238216|Gallagher|Conor|England|CM DM AM|179|24 78 68 73 77 76 78 79 68 84 1 4 3 26|68 74 73 63 74 70 73 75 74 73 77 80 80 85
i272926|Bergvall|Lucas|Sweden|CM AM DM|179|27 78 74 68 77 78 72 71 77 73 1 3 3 20|54 72 65 53 69 68 75 71 68 71 79 77 76 77
i231943|Richarlison||Brazil|ST LW LM|179|12 78 71 78 72 78 53 76 73 68 1 4 4 29|82 71 65 77 71 79 74 94 74 72 65 46 58 84
i268421|Tel|Mathys|France|LM LW ST AM|179|14 78 86 80 70 79 29 64 85 68 1 4 4 21|70 72 56 81 77 79 68 80 67 76 66 18 27 48
i270579|Odobert|Wilson|France|LM LW RM RW|179|18 78 86 73 72 80 30 51 87 68 1 4 3 21|44 76 57 68 75 71 74 59 46 76 65 23 30 41
i270208|Gray|Archie|England|DM CB RB CM|179|20 77 68 61 73 75 75 72 67 77 1 4 2 20|68 68 55 57 60 59 69 73 70 66 75 76 76 72
i205923|Davies|Ben|Wales|CB|186|22 74 52 58 70 70 75 67 53 52 -1 3 3 33|72 71 48 54 52 58 71 72 70 61 74 75 77 78
i236568|Austin|Brandon|England|GK|189|25 67 36 65 64 66 41 65 36 18 1 2 1 27|13 12 11 11 9 9 12 53 54 42 30 11 12 27 69 65 66 65 64`,
FUL: `i192563|Leno|Bernd|Germany|GK|189|1 79 48 79 75 79 47 80 48 44 1 3 1 34|13 9 8 23 14 9 9 68 70 51 48 25 15 28 78 79 79 80 75
i229348|Robinson|Antonee|United States|LB LM|179|3 80 88 57 74 76 76 76 87 85 -1 3 3 29|64 79 39 70 60 45 80 79 68 73 73 80 77 83
i224221|Andersen|Joachim|Denmark|CB|186|4 79 39 57 71 65 80 83 36 74 1 4 2 30|79 54 56 44 58 51 67 70 87 45 83 79 81 86
i241436|Bassey|Calvin|Nigeria|CB|186|5 78 77 44 63 68 77 85 75 78 -1 3 2 26|75 68 37 44 36 36 63 82 88 67 60 76 78 85
i216266|Tete|Kenny|Holland|RB RM|179|2 78 73 48 69 73 78 75 76 74 1 2 2 30|72 76 41 46 41 42 66 83 73 75 68 78 79 79
i228092|Berge|Sander|Norway|DM CM|179|6 79 55 64 75 70 75 84 54 81 1 3 2 28|76 66 51 54 60 61 72 82 88 39 78 75 76 78
i70786|King|Josh|England|AM CM DM|179|21 74 69 66 73 78 61 52 70 67 1 4 3 19|43 70 59 57 69 63 74 46 41 79 74 64 66 60
i213655|Iwobi|Alex|Nigeria|LM DM LW CM|179|8 80 68 77 79 82 63 72 69 88 1 3 4 30|48 78 62 64 85 73 81 65 70 75 77 64 68 59
i240273|Smith Rowe|Emile|England|AM LM CM LW|179|10 77 67 73 76 80 53 60 67 64 1 4 4 26|65 75 66 64 71 74 75 69 61 78 72 47 57 52
i277295|Bobb|Oscar|Norway|RM LM RW LW|179|11 76 81 66 73 81 35 43 83 58 -1 3 4 23|48 74 58 63 65 67 70 47 34 84 70 24 34 44
i264337|Rodrigo Muniz||Brazil|ST|179|9 76 67 77 60 73 42 76 67 69 1 3 3 25|78 47 52 65 71 78 60 84 78 70 53 38 42 79
i200726|Lecomte|Benjamin|France|GK|189|13 73 41 72 74 74 41 72 41 31 -1 3 1 35|10 13 19 20 10 11 20 62 68 36 33 24 11 23 71 72 74 72 74
i235883|Sessegnon|Ryan|England|LB LM|179|15 77 78 68 74 78 73 64 78 70 -1 3 4 26|68 78 44 61 64 69 75 74 59 79 69 74 74 67
i70571|Kevin||Brazil|LM LW|179|16 76 82 70 70 82 33 58 84 67 1 3 4 23|46 74 64 67 69 69 71 63 52 81 69 32 34 62
i237522|Jorge Cuenca||Spain|CB|186|17 76 60 37 60 60 77 73 53 64 -1 3 2 26|75 45 26 44 41 27 29 77 77 57 69 78 77 75
i278399|Gonzalo||Spain|ST|179|7 75 72 76 64 71 46 73 74 72 1 4 3 22|78 58 51 64 71 79 66 86 75 67 60 44 40 64
i222501|Castagne|Timothy|Belgium|RB RM|179|19 75 66 56 70 72 73 71 67 77 1 3 2 30|72 76 33 47 52 56 58 75 66 68 70 73 75 73
i195202|Cairney|Tom|Scotland|CM DM|179|23 74 45 71 76 73 66 62 47 53 -1 2 3 35|58 76 72 65 72 69 76 61 68 64 76 67 69 58
i276695|Charles|Shea|Northern Ireland|DM CM|179|24 73 64 64 72 71 69 76 63 81 1 3 3 22|63 67 66 60 65 63 70 80 74 61 73 69 72 72
i205990|Reed|Harrison|England|DM CM|179|27 72 51 62 71 68 71 61 55 36 1 3 2 31|53 72 61 49 68 59 65 61 66 62 71 74 75 82
i83235|César Palacios||Spain|AM CM ST|179|12 67 65 64 64 67 45 56 64 60 1 3 3 21|50 58 46 62 64 64 60 55 52 62 63 44 53 60
i279008|De Fougerolles|Luc|Canada|CB|186|14 66 63 32 45 52 67 67 63 68 1 4 2 20|63 33 33 44 27 27 28 69 67 57 54 66 70 66
i278578|Kusi-Asare|Jonah|Sweden|ST|179|18 62 63 59 44 60 26 65 59 50 1 3 2 19|66 44 34 56 55 63 40 75 77 55 42 21 25 49`,
CRY: `i233306|Henderson|Dean|England|GK|189|1 82 55 79 79 82 55 81 55 32 1 3 1 29|13 14 10 16 6 9 13 69 64 61 48 11 14 35 83 79 82 81 79
i250954|Richards|Chris|United States|CB|186|3 80 65 27 60 66 81 78 64 72 1 3 2 26|78 48 24 37 22 23 49 84 81 60 67 82 81 78
i213991|Lerma|Jefferson|Colombia|DM CM CB|179|4 76 66 70 69 73 76 76 65 76 1 3 3 31|78 65 60 58 74 64 67 86 70 65 77 77 76 86
i232938|Tomiyasu|Takehiro|Japan|LB RB CB CM|179|5 76 67 33 67 71 78 76 66 68 1 5 2 27|74 70 37 37 28 29 48 81 78 64 71 78 78 78
i259694|Mingueza||Spain|RB LM RM|179|2 80 78 69 79 77 76 76 76 82 1 3 3 27|75 80 77 55 70 68 78 83 72 75 77 76 76 75
i259240|Wharton|Adam|England|CM DM|179|8 82 54 63 85 80 77 69 54 70 -1 3 3 22|64 83 71 53 65 62 84 66 66 71 87 80 79 76
i232730|Kamada|Daichi|Japan|CM DM|179|6 79 68 75 79 80 67 66 69 73 1 3 3 30|56 75 73 78 74 75 78 64 57 75 78 72 73 81
i237646|Muñoz|Daniel|Colombia|RB RM|179|10 82 76 70 73 77 80 77 75 88 1 3 3 30|79 79 48 58 60 72 66 82 69 74 70 81 81 83
i259377|Yeremy Pino||Spain|LW RW LM RM|179|11 79 75 74 80 81 38 51 77 69 1 4 3 23|46 79 76 64 73 76 77 53 37 81 78 29 48 63
i236461|Mateta|Jean-Philippe|France|ST|179|9 81 75 82 69 76 42 81 69 68 1 5 3 29|83 59 54 88 78 82 75 83 88 53 63 41 39 81
i235353|Sarr|Ismaïla|Senegal|RW RM|179|7 81 87 80 76 80 40 69 88 72 1 2 3 28|75 75 60 79 76 81 78 86 71 73 72 37 39 57
i215223|Benítez|Walter|Argentina|GK|189|13 78 38 77 72 79 40 78 38 40 1 2 1 33|13 12 17 25 14 14 20 69 80 45 27 21 20 28 78 77 79 78 72
i240947|Mitchell|Tyrick|England|LB LM|179|15 79 75 54 69 74 77 73 74 92 -1 3 2 27|58 77 37 45 50 54 75 71 65 76 63 78 80 72
i70888|Khalaili|Anan|Israel|RM RB RW|179|16 78 84 72 71 80 66 72 81 83 1 4 4 21|59 76 52 56 64 80 71 75 67 80 68 66 69 72
i258444|Guessand|Evann|Côte d Ivoire|RW RM ST|179|17 78 78 76 73 78 36 72 76 68 1 3 3 25|76 77 52 61 75 78 70 87 76 70 69 25 41 61
i238756|Strand Larsen|Jørgen|Norway|ST|179|19 77 73 79 62 70 32 80 67 78 1 3 3 26|78 45 55 69 78 81 57 86 84 52 54 26 27 72
i206516|Hughes|Will|England|DM CM|179|21 77 36 62 76 75 73 67 38 69 -1 3 3 31|58 74 66 66 60 62 77 56 60 67 75 78 77 84
i243282|McNeil|Dwight|England|RM LM AM|179|23 76 67 76 77 77 55 65 68 73 -1 2 3 26|59 81 74 62 83 72 81 68 64 75 74 46 60 57
i242619|Doucouré|Cheick|Mali|DM CM|179|24 76 54 55 72 74 74 70 53 54 1 3 3 26|58 66 47 52 56 53 68 67 74 66 75 78 77 80
i74133|Canvot|Jaydee|France|CB|186|27 76 75 32 62 68 76 76 69 65 1 3 2 20|71 45 26 44 26 29 60 83 82 67 67 77 78 72
i236988|Nketiah|Eddie|England|ST|179|12 75 80 75 64 76 25 64 82 66 1 3 3 27|70 59 53 71 72 76 65 78 63 78 51 20 19 58
i258490|Riad|Chadi|Morocco|CB|186|14 74 61 32 63 63 74 73 57 61 -1 3 2 23|73 49 28 46 32 27 67 78 78 59 68 73 75 75
i73895|Devenny|Justin|Northern Ireland|CM RW LM AM|179|18 72 63 68 73 71 65 66 60 69 -1 2 3 22|59 73 74 75 67 66 76 64 62 67 72 66 70 72
i243388|Sosa|Borna|Croatia|LB LM|179|20 72 68 53 75 73 70 66 68 60 -1 3 3 28|66 78 68 31 65 41 79 72 68 66 72 70 72 65
i278875|Gozo|Zavier|United States|RM AM RW CM|179|22 71 88 65 59 74 48 65 89 77 1 3 4 19|47 59 37 59 57 69 35 70 62 83 53 36 53 54
i271191|Whitworth|Joe|England|GK|189|25 66 48 67 66 65 46 64 48 17 1 3 1 22|12 13 26 18 8 8 24 56 54 46 45 14 11 28 65 67 65 64 66`,
BHA: `i258498|Verbruggen|Bart|Holland|GK|189|1 81 51 77 81 84 50 81 51 40 1 4 1 24|15 10 15 21 7 8 11 71 72 52 52 19 17 28 80 77 84 81 81
i235152|Kadıoğlu|Ferdi|Turkey|LB RB CM|179|3 80 79 68 76 80 76 67 80 86 1 4 3 26|66 81 63 52 72 65 76 67 59 89 70 75 77 62
i275192|Vušković|Luka|Croatia|CB|186|4 81 54 62 62 65 83 82 53 77 1 3 2 19|87 38 60 53 59 61 38 86 86 50 75 80 86 79
i225863|Boscagli|Olivier|France|CB|186|5 78 60 53 75 75 78 73 65 64 -1 3 3 28|76 72 56 41 65 43 52 89 76 67 81 81 79 73
i248793|Wieffer|Mats|Holland|RB DM CM RM|179|2 79 67 67 76 75 78 76 67 77 1 3 3 26|76 75 52 55 69 62 76 80 72 67 78 79 81 84
i272500|Baleba|Carlos|Cameroon|DM CM|179|8 80 74 70 76 79 78 78 73 76 -1 3 3 22|67 70 63 50 75 63 75 79 78 75 79 82 81 80
i257400|Ayari|Yasin|Sweden|DM CM|179|6 79 69 76 77 80 74 64 69 79 1 3 3 22|46 70 63 61 84 70 75 56 51 79 80 78 79 79
i255565|Mitoma|Kaoru|Japan|LM LW|179|10 81 83 76 76 86 57 63 86 72 1 4 4 29|52 77 62 66 75 79 76 71 60 89 68 57 59 58
i269278|Gómez|Diego|Paraguay|CM AM RM DM|179|11 78 70 76 76 77 73 76 71 80 1 3 3 23|65 70 65 63 76 75 74 74 70 72 78 72 76 85
i271800|Minteh|Yankuba|Gambia|RM LM RW LW|179|9 80 93 72 73 84 57 57 94 71 -1 3 4 22|58 80 58 67 68 74 77 69 47 92 57 54 60 63
i245637|Rutter|Georginio|France|AM ST|179|7 77 75 75 75 79 61 71 75 69 -1 5 5 24|72 73 68 70 73 75 75 82 74 74 75 56 67 62
i188836|Steele|Jason|England|GK|189|13 73 41 72 78 72 39 73 41 29 1 2 1 36|28 11 15 24 12 15 19 63 55 36 55 11 18 39 74 72 72 73 78
i190765|Groß|Pascal|Germany|DM CM|179|15 79 37 74 84 78 71 71 41 79 1 4 3 35|53 85 78 73 74 72 85 57 66 68 85 71 71 78
i251479|De Cuyper|Maxim|Belgium|LB LM|179|16 78 76 73 80 77 73 72 78 82 -1 4 2 25|64 85 73 78 74 70 80 75 65 75 79 73 75 78
i277283|Hinshelwood|Jack|England|DM AM RB CM|179|17 77 66 71 76 76 74 72 67 73 1 4 3 21|78 73 67 65 66 73 72 86 69 70 78 75 75 73
i240734|O’Riley|Matt|Denmark|AM CM DM|179|19 77 61 77 79 76 67 69 63 69 -1 4 3 25|66 74 74 77 76 77 78 70 68 70 79 67 70 71
i199915|Dunk|Lewis|England|CB|186|21 77 36 52 66 64 78 79 33 67 1 2 2 34|79 41 70 40 67 42 60 76 84 34 76 77 78 83
i73070|David|Promise|Canada|ST|179|23 76 71 79 60 67 29 85 70 76 1 3 2 25|78 52 56 75 70 83 30 91 93 39 47 20 24 74
i239360|Struijk|Pascal|Holland|CB|186|24 76 60 46 61 64 76 79 61 77 -1 4 2 27|77 45 32 64 32 42 42 83 80 53 70 74 76 76
i251942|Costinha||Portugal|RB RM|179|27 75 78 65 72 74 70 77 79 81 1 3 3 26|68 75 49 69 63 65 69 80 72 70 73 71 74 82
i241585|Igor Julio||Brazil|CB LB|186|12 75 62 42 61 57 75 79 58 55 -1 2 2 28|70 54 30 47 40 36 58 79 89 61 65 74 76 82
i259608|Ferguson|Evan|Republic of Ireland|ST AM|179|14 74 68 75 60 71 21 72 67 66 1 3 3 21|75 50 53 67 78 76 63 81 76 66 50 13 13 65
i73885|Kostoulas|Charalampos|Greece|ST|179|18 73 79 72 61 74 41 72 78 69 1 3 3 19|72 45 40 72 65 74 61 84 72 72 63 34 41 71
i274699|Tzimas|Stefanos|Greece|ST|179|20 73 75 72 56 70 31 70 78 60 1 3 3 20|72 44 53 68 66 74 59 86 76 70 51 28 27 63
i274516|Osman|Ibrahim|Ghana|LM RM LW RW|179|22 72 91 64 63 76 28 57 93 65 1 2 3 21|52 61 58 53 57 65 65 69 53 85 59 29 20 56
i243588|McGill|Tom|Canada|GK|189|25 62 32 60 63 63 31 61 32 31 1 2 1 26|10 14 10 13 9 5 14 48 50 37 30 14 12 27 62 60 63 61 63`,
BRE: `i240913|Kelleher|Caoimhín|Republic of Ireland|GK|189|1 80 52 77 79 82 51 80 52 19 1 4 1 27|13 13 11 30 8 6 12 71 71 44 50 12 10 21 80 77 82 80 79
i243606|Lewis-Potter|Keane|England|LB LM RM LW|179|3 77 77 70 74 78 72 64 78 79 1 4 3 25|70 80 61 63 68 71 77 73 55 85 66 73 74 66
i248484|Collins|Nathan|Republic of Ireland|CB|186|4 79 54 31 58 64 80 81 52 78 1 3 2 25|81 50 25 35 19 29 39 83 83 46 66 79 79 78
i242453|van den Berg|Sepp|Holland|CB|186|5 78 72 38 64 67 79 76 68 71 1 3 2 24|83 61 32 40 35 32 49 87 78 56 67 76 80 73
i277869|Kayode|Michael|Italy|RB RM|179|2 81 81 49 72 76 78 80 83 88 1 3 3 22|69 81 40 50 41 46 75 84 77 78 64 79 80 75
i229723|Jensen|Mathias|Denmark|CM DM AM|179|8 80 63 72 82 78 70 72 64 76 1 4 3 30|50 83 68 69 77 70 81 64 68 77 86 75 73 77
i258601|Sangaré|Mamadou|Mali|CM DM|179|6 81 80 67 76 81 78 72 83 85 -1 4 3 24|56 61 51 56 74 63 67 73 64 78 81 83 82 76
i241508|Damsgaard|Mikkel|Denmark|AM CM LM|179|10 80 66 73 82 81 66 65 66 78 1 3 4 26|52 79 78 64 74 75 82 61 57 82 82 69 74 68
i260926|Schade|Kevin|Germany|LM ST LW|179|11 79 92 75 71 78 30 73 93 82 1 4 3 24|84 72 55 68 68 78 70 95 69 73 63 23 30 68
i275771|Igor Thiago||Brazil|ST|179|9 82 74 83 67 75 44 85 72 80 1 4 2 25|82 56 57 85 74 85 64 91 87 65 59 39 43 83
i265552|Ouattara|Dango|Burkina Faso|RM LM ST RW|179|7 79 85 74 73 80 54 66 87 70 -1 3 4 24|74 79 55 65 69 78 76 83 65 75 65 52 52 60
i264133|Valdimarsson|Hákon|Iceland|GK|189|13 69 38 66 70 70 40 68 38 35 1 3 1 24|10 15 10 12 16 11 29 52 50 32 42 12 10 26 68 66 70 68 70
i270608|Yarmoliuk|Yehor|Ukraine|DM CM|179|15 78 66 65 75 76 74 73 68 82 1 3 3 22|58 70 63 60 66 64 74 69 68 67 79 75 78 76
i235167|Janelt|Vitaly|Germany|DM CM|179|16 78 53 70 74 73 76 76 53 79 -1 3 3 28|69 70 54 52 70 68 72 71 75 68 80 80 77 78
i224258|Ajer|Kristoffer|Norway|CB RB LB|186|17 77 67 56 65 68 76 79 65 69 1 3 3 28|75 69 42 49 47 58 58 77 87 42 64 75 77 72
i224494|Henry|Rico|Jamaica|LB LM|179|19 76 80 45 66 75 74 62 80 64 -1 2 3 29|54 73 43 49 44 40 62 65 54 84 57 75 78 78
i243669|Anthony|Jaidon|England|LM RM LW RW|179|21 76 78 72 70 76 39 67 78 84 1 3 3 26|52 73 61 65 66 75 74 69 64 71 60 29 48 51
i196978|Wilson|Callum|England|ST|179|23 76 65 78 66 75 42 62 67 37 1 3 3 34|77 61 52 86 74 78 63 78 67 69 62 40 40 75
i248808|Hickey|Aaron|Scotland|RB LB RM LM|179|24 75 69 56 70 74 74 64 69 60 1 5 2 24|69 75 40 52 60 48 61 69 59 67 68 73 76 78
i238717|Pinnock|Ethan|Jamaica|CB|186|27 75 52 36 55 59 77 69 53 45 -1 3 2 33|77 42 37 44 31 31 40 72 78 48 62 77 76 78
i256725|Fábio Carvalho||Portugal|AM CM DM|179|12 74 74 69 70 77 46 41 75 53 1 4 4 24|43 69 53 63 65 73 72 47 34 82 69 39 54 42
i263640|Milambo|Antoni|Holland|CM AM|179|14 73 70 68 70 75 62 59 71 65 1 3 4 21|57 61 56 60 67 69 65 68 60 81 73 66 67 48
i231445|Dasilva|Josh|England|CM DM|179|18 71 64 71 72 74 64 61 66 35 -1 3 3 27|50 68 52 55 77 68 71 64 68 65 75 62 66 74
i278957|Meghoma|Jayden|England|LB LM LW|179|20 68 75 44 63 71 62 60 73 70 -1 3 2 20|45 72 46 44 42 44 59 60 58 73 57 63 68 54
i74759|Gustavo Nunes||Brazil|LM RM LW RW|179|22 67 81 61 61 69 31 48 85 59 1 3 3 20|51 63 54 59 63 60 57 62 46 80 55 27 31 38
i236663|Balcombe|Ellery|England|GK|189|25 63 39 62 61 64 39 60 39 28 1 3 1 26|12 10 13 16 13 10 12 59 64 45 29 18 10 28 64 62 64 60 61`,
BOU: `i269626|Petrović|Đorđe|Serbia|GK|189|1 79 47 78 73 81 49 77 47 37 1 2 1 26|13 11 12 13 11 11 12 69 73 45 50 15 15 27 80 78 81 77 73
i256769|Truffert|Adrien|France|LB LM|179|3 80 83 57 73 75 76 73 84 92 -1 3 3 24|60 80 53 54 51 52 66 76 65 70 72 78 79 67
i246565|Diakité|Bafodé|France|CB|186|4 79 69 46 66 70 80 78 66 73 1 4 2 25|81 67 36 48 36 41 52 85 78 69 69 77 81 81
i248492|Hill|James|England|CB RB|186|5 78 71 40 62 67 78 75 70 68 1 3 2 24|77 60 32 38 40 34 53 91 77 59 65 80 78 77
i224294|Cook|Lewis|England|DM RB CM|179|2 78 68 63 76 77 75 70 67 77 1 4 3 29|50 76 65 60 65 60 78 64 64 76 77 80 78 79
i261299|Scott|Alex|England|CM DM AM|179|6 81 68 71 80 82 76 73 69 89 1 3 3 23|58 76 72 52 73 69 79 68 65 84 80 80 77 76
i232999|Adams|Tyler|United States|DM CM|179|10 79 77 60 73 76 79 75 80 79 1 3 3 27|65 69 50 58 61 55 72 77 69 77 76 83 82 85
i237477|Tavernier|Marcus|England|LM RM AM LW|179|8 79 80 78 77 79 60 67 81 84 -1 3 3 27|50 81 79 78 75 76 83 69 62 78 70 59 66 60
i236920|Kluivert|Justin|Holland|AM LM LW|179|15 79 86 78 77 81 42 60 87 76 1 4 4 27|57 77 68 83 81 75 74 69 50 87 75 34 45 65
i83494|Rayan||Brazil|RM RW|179|11 79 85 78 74 80 35 74 86 73 -1 2 3 20|73 75 66 78 75 79 74 88 76 72 69 28 35 66
i277909|Kroupi|Eli Junior|France|ST AM|179|9 80 83 83 71 81 48 65 84 66 1 3 3 20|74 64 63 81 85 82 79 88 62 80 70 38 54 66
i172203|Forster|Fraser|England|GK|189|13 71 26 69 67 71 27 71 26 29 1 5 1 38|13 19 19 22 12 13 10 64 80 39 39 22 13 44 70 69 71 71 67
i256612|Evanilson||Brazil|ST|179|7 79 75 78 69 77 37 75 74 74 1 4 3 26|77 64 57 69 73 80 68 86 76 69 67 37 41 73
i213884|Christie|Ryan|Scotland|DM CM|179|16 78 66 71 76 77 73 74 66 81 -1 4 3 31|53 72 70 73 70 68 75 66 69 78 78 79 75 82
i255223|Adli|Amine|Morocco|LM ST LW AM|179|17 77 78 75 72 81 46 69 80 64 -1 3 4 26|74 72 52 68 72 77 73 89 67 86 67 33 49 74
i270086|António Silva||Portugal|CB|186|19 77 77 37 64 69 77 80 75 83 1 2 2 22|76 45 26 40 22 31 36 82 83 57 76 74 79 70
i264174|Juanlu Sánchez||Spain|RB RM RW|179|21 76 80 68 73 75 71 73 79 77 1 3 3 23|64 77 51 56 67 70 69 77 69 75 71 72 73 79
i220196|Brooks|David|Wales|RM RW|179|23 76 70 71 77 78 49 57 69 59 -1 3 4 29|59 78 70 65 73 71 80 62 53 75 71 43 54 62
i272445|Álvaro Rodríguez||Uruguay|ST AM|179|24 75 82 72 64 76 38 77 77 70 -1 3 3 22|81 65 51 63 63 74 65 94 84 78 58 36 35 64
i247678|Araujo|Julián|Mexico|RB RM|179|27 74 83 35 64 70 71 72 86 73 1 2 2 25|66 70 37 44 36 25 55 80 67 78 62 71 73 80
i70903|Tóth|Alex|Hungary|CM DM|179|12 73 67 68 74 72 70 63 68 65 1 3 2 20|61 75 69 57 71 68 81 66 58 68 74 71 72 71
i190885|Smith|Adam|England|RB RM|179|14 73 56 59 72 70 73 68 54 64 1 3 3 35|69 73 65 55 68 50 71 68 68 65 69 72 75 73
i81319|Milosavljević|Veljko|Serbia|CB|186|18 72 53 39 55 55 71 76 52 64 1 2 2 19|71 41 33 42 37 30 50 79 83 36 59 70 72 72
i266815|Gannon-Doak|Ben|Scotland|RM RW|179|20 71 88 66 67 75 28 52 88 43 1 4 4 20|41 70 57 58 65 67 69 60 52 86 62 28 30 60
i240060|Aarons|Max|England|RB RM|179|22 70 76 42 64 71 65 70 79 75 1 3 3 26|53 65 32 27 36 41 50 71 69 79 62 65 68 67
i243048|Dennis|Will|England|GK|189|25 66 38 65 63 67 39 66 38 28 1 3 1 26|11 12 11 17 8 7 12 58 61 28 25 14 12 17 67 65 67 66 63`,
LEE: `i263063|Trafford|James|England|GK|189|1 79 49 77 78 80 48 78 49 40 1 3 1 23|15 17 12 16 9 8 23 63 55 52 53 20 16 28 79 77 80 78 78
i236822|Gudmundsson|Gabriel|Sweden|LB LM|179|3 78 87 64 73 77 72 75 87 86 -1 3 3 27|53 80 58 46 69 59 77 75 69 74 69 74 76 74
i221491|Elvedi|Nico|Switzerland|CB|186|4 78 70 39 62 64 79 78 68 74 1 3 2 29|75 65 29 37 45 30 45 82 80 64 64 77 78 77
i244238|Bijol|Jaka|Slovenia|CB|186|5 77 63 59 64 62 78 81 62 79 1 3 2 27|83 45 47 53 53 57 47 88 84 53 74 78 75 76
i244591|Bogle|Jayden|England|RB RM|179|2 76 77 56 70 75 71 72 78 85 1 3 3 26|64 73 38 44 51 57 60 76 67 79 68 72 74 67
i235735|Ampadu|Ethan|Wales|DM CM|179|8 80 68 55 75 73 78 79 68 85 1 4 2 25|71 72 52 56 52 51 74 80 77 67 78 81 80 78
i257191|Stach|Anton|Germany|CM DM|179|6 80 67 72 81 76 78 79 65 82 1 4 3 27|76 83 85 51 81 65 83 82 79 53 78 85 79 75
i236764|Tanaka|Ao|Japan|CM DM|179|10 76 67 70 74 77 72 68 65 75 1 3 3 27|60 67 65 60 72 69 70 68 65 81 75 75 74 67
i242530|Okafor|Noah|Switzerland|LW ST LM AM|179|11 77 88 76 70 78 32 68 89 56 1 4 4 26|66 70 63 70 73 78 78 86 78 78 64 20 25 55
i221479|Calvert-Lewin|Dominic|England|ST|179|9 79 73 77 65 73 39 83 69 80 1 2 3 29|86 62 54 82 69 78 64 91 85 61 58 35 31 78
i220710|Wilson|Harry|Wales|RW RM AM|179|7 81 76 82 81 82 46 59 77 80 -1 2 3 29|69 83 85 77 86 80 86 71 53 80 77 40 45 45
i230670|Lucas Perri||Brazil|GK|189|13 76 39 77 70 77 41 75 39 38 1 2 1 28|13 19 20 19 13 11 22 69 80 37 40 25 18 28 76 77 77 75 70
i229266|Rodon|Joe|Wales|CB|186|15 77 76 40 58 59 77 79 71 77 1 3 2 28|76 42 32 40 36 33 50 86 80 54 63 76 76 75
i247361|Aaronson|Brenden|United States|RW AM RM CM|179|16 76 78 71 74 77 60 62 79 88 1 3 3 25|49 74 67 68 70 73 73 62 53 79 70 63 65 54
i231554|Justin|James|England|RB LB CB|179|17 76 75 53 70 72 73 72 75 75 1 4 3 28|72 75 60 45 47 55 60 87 69 67 67 73 74 74
i243134|Ramazani|Largie|Belgium|LW LM RM RW|179|19 76 91 70 69 79 41 65 92 75 1 4 3 25|61 71 60 75 65 71 66 78 60 91 63 35 34 63
i237161|Longstaff|Sean|England|CM DM|179|21 76 55 69 77 73 72 67 54 70 1 4 2 28|53 79 63 54 69 66 80 61 67 59 77 74 76 66
i230084|Nmecha|Lukas|Germany|ST|179|23 76 77 76 66 73 40 74 75 68 1 4 3 27|74 58 52 81 71 76 61 85 78 71 59 37 33 71
i232104|James|Daniel|Wales|RW RM|179|24 75 89 71 69 76 50 58 90 70 1 4 3 28|54 73 54 64 66 74 73 63 44 84 62 42 45 77
i248384|Gruev|Ilia|Bulgaria|DM CM|179|27 75 64 57 74 72 72 69 63 72 -1 3 3 26|59 70 66 62 58 52 73 67 68 64 75 72 74 68
i262027|Muharemović|Tarik|Bosnia and Herzegovina|CB|186|12 75 57 23 54 61 76 78 51 72 -1 3 2 23|70 37 26 25 21 17 29 75 82 58 66 77 76 77
i258906|Gnonto|Wilfried|Italy|LW LM RW RM|179|14 74 86 72 66 79 46 67 85 69 1 4 3 22|54 63 53 65 67 72 67 74 67 86 64 42 52 61
i270206|Mateo Joseph||Spain|ST RM AM RW|179|18 72 82 73 59 70 45 72 79 73 1 3 2 22|69 52 50 67 74 73 60 81 72 75 46 43 46 67
i203215|Cairns|Alex|England|GK|189|20 62 49 61 61 62 49 62 49 23 -1 3 1 33|11 12 12 22 13 11 14 46 39 43 47 15 11 39 63 61 62 62 61
i74145|Chambers|Sam|Scotland|AM RM CM|179|22 62 67 57 61 64 45 51 66 52 1 3 3 19|40 60 47 58 54 59 44 48 54 68 59 48 47 44
i85912|Cresswell|Alfie|England|CM DM|179|25 60 68 49 60 62 55 62 68 59 1 3 2 19|47 57 40 47 50 46 55 60 65 69 62 56 58 59`,
SUN: `i263798|Roefs|Robin|Holland|GK|189|1 81 54 79 77 83 54 81 54 23 -1 3 1 23|14 11 14 16 5 5 10 62 64 31 14 7 13 24 81 79 83 81 77
i236045|Reinildo||Mozambique|LB|179|3 80 78 57 69 74 79 77 77 80 -1 3 3 32|76 74 36 44 47 57 68 85 74 69 64 80 79 81
i240359|Alderete|Omar|Paraguay|CB|186|4 81 58 61 63 70 81 80 56 71 -1 3 2 29|80 58 53 45 67 55 56 89 83 63 66 81 81 83
i243908|Ballard|Daniel|Northern Ireland|CB|186|5 78 60 43 58 60 78 82 55 68 1 3 2 26|79 44 35 45 37 39 49 84 88 50 69 76 78 82
i226166|Mukiele|Nordi|France|RB CB DM|179|2 81 71 50 71 73 81 80 73 80 1 3 3 28|78 76 33 45 52 40 71 79 78 65 69 82 82 83
i199503|Xhaka|Granit|Switzerland|DM CM|179|8 85 45 75 85 74 78 81 40 84 -1 3 3 33|72 77 78 65 84 67 82 70 76 51 89 77 79 90
i269230|Sadiki|Noah|Congo DR|DM CM AM|179|6 80 79 67 75 80 75 75 80 90 1 3 3 21|53 70 49 52 69 66 73 71 67 84 76 80 80 76
i246350|Le Fée|Enzo|France|AM LM CM LW|179|10 80 64 72 81 82 69 64 66 85 1 3 4 26|45 79 71 78 70 73 80 57 55 83 81 72 74 63
i264293|Diarra|Habib|Senegal|CM AM|179|11 77 70 70 75 77 71 71 74 77 1 2 2 22|58 72 52 79 68 66 70 72 69 73 77 76 76 68
i275048|Talbi|Chemsdine|Morocco|RM LM RW LW|179|9 77 88 72 71 80 51 55 89 74 1 4 3 21|45 75 60 62 78 70 76 64 51 87 61 57 44 40
i251810|Brobbey|Brian|Holland|ST|179|7 78 83 75 61 73 30 85 81 67 1 4 3 24|75 48 44 62 66 78 60 94 94 65 53 26 23 84
i259987|Ellborg|Melker|Sweden|GK|189|13 68 45 67 66 68 45 67 45 27 1 1 1 23|10 12 11 18 6 5 11 48 44 43 19 8 12 27 69 67 68 67 66
i202371|Meunier|Thomas|Belgium|RB RM|179|15 78 59 74 73 71 78 82 55 81 1 4 3 34|81 81 56 65 77 70 76 84 84 57 75 79 80 76
i266400|Hume|Trai|Northern Ireland|RB LB RM|179|16 78 75 52 67 70 76 76 76 83 1 3 2 24|70 74 44 52 51 46 66 78 70 69 64 77 77 84
i260779|Adingra|Simon|Côte d Ivoire|LM RM LW RW|179|17 76 87 70 70 80 30 54 87 70 1 3 3 24|32 70 53 60 67 71 65 56 48 88 65 27 32 47
i74491|Methalie|Dayann|France|LB LM|179|19 75 89 50 65 71 71 78 84 77 -1 3 3 20|59 69 28 35 32 58 60 82 78 67 65 70 73 79
i247335|Isidor|Wilson|Haiti|ST|179|21 75 76 74 62 72 32 73 77 68 1 3 3 26|75 55 55 65 69 75 66 85 74 70 53 29 28 72
i273459|Rigg|Chris|England|AM RM CM|179|23 74 68 68 74 76 60 56 68 68 -1 3 3 19|47 74 58 62 68 70 75 53 47 77 73 61 62 66
i215700|O’Nien|Luke|England|CB|186|24 73 66 58 65 67 72 74 69 68 1 4 2 31|68 60 58 59 60 57 60 83 71 69 68 71 72 85
i264205|Angulo|Nilson|Ecuador|LM RM LW RW|179|27 73 78 69 69 74 38 59 77 64 1 4 4 23|55 72 57 62 70 69 75 68 58 71 66 39 35 51
i216464|Browne|Alan|Republic of Ireland|CM DM RM AM|179|12 72 69 69 70 72 69 78 70 90 1 3 3 31|69 67 64 68 68 67 64 76 72 74 70 69 70 80
i268903|Mundle|Romaine|England|LM LW|179|14 72 78 71 68 74 38 53 78 66 1 3 3 23|42 72 62 58 74 69 73 54 48 80 60 31 44 50
i83236|Ta Bi|Jocelin|Côte d Ivoire|RM RW|179|18 69 88 68 62 74 39 53 89 59 -1 4 4 21|48 64 62 66 71 63 66 65 54 88 53 36 39 40
i266467|Seelt|Jenson|Holland|CB RB DM|186|20 68 56 35 49 50 68 72 53 62 1 3 2 23|67 35 34 39 33 28 35 73 80 43 52 62 70 65
i240867|Alese|Ajibola|England|LB CB LM|179|22 66 74 35 53 59 66 74 70 67 -1 3 2 25|62 56 27 28 35 32 49 78 80 55 51 65 68 65
i194150|Moore|Simon|England|GK|189|25 65 48 64 65 65 47 64 48 36 1 3 1 36|20 14 12 11 19 13 14 61 57 54 52 23 13 34 66 64 65 64 65`,
COV: `i263339|Rushworth|Carl|England|GK|189|1 76 56 75 75 77 55 75 56 40 -1 2 1 25|14 13 22 10 9 6 13 66 58 55 45 15 14 20 76 75 77 75 75
i232755|Dasilva|Jay|Wales|LB LM|179|3 73 77 48 70 76 67 63 80 77 -1 3 3 28|54 72 59 43 54 38 70 67 55 86 64 69 69 63
i257253|Thomas|Bobby|England|CB|186|4 74 64 51 51 57 73 83 58 72 1 3 2 25|79 29 33 45 40 51 33 86 86 47 62 72 72 88
i270846|Amenda|Aurèle|Switzerland|CB RB|186|5 74 68 28 53 54 73 77 64 44 1 3 2 23|76 44 23 36 18 24 26 88 91 35 69 68 74 78
i251626|van Ewijk|Milan|Holland|RB RM|179|2 75 92 58 67 73 68 72 93 90 1 3 3 25|59 69 64 41 63 52 65 78 65 84 63 71 69 66
i212118|Grimes|Matt|England|DM CM|179|8 76 56 61 77 75 70 71 55 94 -1 4 3 31|57 74 68 65 65 56 74 62 62 78 78 72 70 69
i239529|Onyeka|Frank|Nigeria|DM CM|179|6 75 75 66 68 74 73 79 70 85 1 3 3 28|65 63 46 48 68 65 64 77 76 79 72 75 74 80
i234741|Hamer|Gustavo|Holland|LM AM LW CM|179|10 75 70 73 78 75 72 74 72 72 1 3 3 29|68 78 77 67 77 70 80 75 70 79 78 72 74 86
i251690|Rudoni|Jack|England|AM CM DM|179|11 75 71 71 74 77 64 74 70 84 -1 4 3 25|74 75 71 59 70 71 74 79 71 74 72 64 63 68
i254910|Sakamoto|Tatsuhiro|Japan|RM RW|179|9 74 75 66 71 78 62 64 78 87 -1 4 3 29|61 76 64 52 69 66 77 73 47 83 68 61 63 74
i238743|Wright|Haji|United States|ST LM LW|179|7 74 83 73 61 71 33 75 80 73 1 4 3 28|73 63 52 81 65 75 62 82 81 68 46 32 20 62
i198350|Bentley|Daniel|England|GK|189|13 70 48 67 68 71 46 70 48 31 1 3 1 33|11 18 12 22 13 11 12 64 67 51 26 22 11 24 71 67 71 70 68
i236784|Mason-Clark|Ephron|Jamaica|LM LW|179|15 75 86 71 69 76 36 78 85 75 1 4 4 27|69 73 60 60 67 73 72 88 82 84 58 26 39 67
i230978|Awoniyi|Taiwo|Nigeria|ST|179|16 74 66 73 60 69 32 73 65 38 1 2 3 29|75 57 44 70 66 73 55 85 88 55 56 33 27 77
i73638|Yirenkyi|Caleb|Ghana|CM CB DM|179|17 73 75 65 67 73 70 89 77 92 1 4 3 20|62 58 50 52 65 65 54 86 91 84 72 68 74 80
i241645|Torp|Victor|Denmark|DM CM AM|179|19 73 61 73 75 73 68 67 63 73 1 4 3 27|59 70 78 68 77 70 74 67 66 72 76 69 70 63
i235744|Thomas-Asante|Brandon|Ghana|ST AM RM RW|179|21 73 83 71 64 72 45 80 84 84 1 4 3 27|68 64 52 56 70 72 64 85 78 84 59 46 42 78
i264880|Tchaouna|Loum|France|RM RW ST|179|23 73 86 73 66 72 37 63 87 62 -1 3 3 22|54 70 59 69 71 72 70 75 69 66 63 32 36 47
i246873|Kitching|Liam|England|CB|186|24 73 62 41 58 62 71 82 56 72 -1 3 2 26|72 47 28 29 36 38 39 80 84 51 67 71 72 90
i261335|Kesler-Hayden|Kaine|England|RB RM LB RW|179|27 72 88 55 66 71 65 65 90 79 1 4 3 23|54 67 51 50 52 56 60 71 56 82 65 65 67 66
i277485|Chérif|Sidiki|France|ST|179|12 72 86 71 60 72 35 78 80 71 1 3 3 19|60 62 46 60 68 73 58 84 85 72 50 30 34 66
i240500|Woolfenden|Luke|England|CB|186|14 72 63 34 61 62 72 75 66 66 1 3 2 27|70 52 33 45 28 30 39 80 81 47 65 70 73 70
i251555|Eccles|Josh|England|DM CM AM|179|18 71 69 65 69 69 69 71 70 79 1 3 2 26|62 66 62 66 67 64 70 70 64 73 70 69 70 77
i251198|Simms|Ellis|England|ST|179|20 71 71 72 56 65 34 78 69 74 1 4 3 25|73 45 51 64 68 72 59 85 83 59 54 21 27 70
i233047|Latibeaudiere|Joel|Jamaica|CB RB|186|22 71 53 38 57 61 71 76 53 74 1 3 2 26|69 53 36 34 23 35 42 73 76 53 61 70 72 79
i255976|Dovin|Oliver|Sweden|GK|189|25 70 47 68 68 71 47 68 47 32 1 2 1 24|11 10 10 11 6 6 14 56 50 50 50 13 10 21 70 68 71 68 68`,
HUL: `i252552|Tzolakis|Konstantinos|Greece|GK|189|1 79 53 76 76 83 54 78 53 43 1 3 1 23|11 12 11 16 11 10 31 68 68 63 56 9 14 38 78 76 83 78 76
i276633|Mendy|Nobel|Senegal|CB LB|186|3 75 80 46 58 62 73 82 77 65 -1 3 2 21|72 55 41 40 42 43 46 91 90 55 58 73 73 83
i272895|Hughes|Charlie|England|CB|186|4 74 68 40 63 65 73 80 70 73 1 3 2 22|73 54 35 42 37 31 56 84 82 66 72 71 74 81
i213697|McNair|Paddy|Northern Ireland|CB|186|5 72 60 62 67 67 73 75 61 76 1 3 3 31|72 69 67 63 66 58 65 78 75 62 69 72 73 75
i224099|Coyle|Lewie|England|RB LB RM LM|179|2 70 69 53 66 67 67 75 70 81 1 3 2 30|61 70 58 40 59 44 69 73 71 75 67 66 68 76
i242087|Morita|Hidemasa|Japan|CM DM|179|8 78 68 71 75 78 72 78 67 83 1 5 3 31|47 70 57 52 71 73 72 68 77 75 77 75 76 76
i241953|Slater|Regan|England|DM CM|179|6 72 71 62 70 74 68 70 73 86 1 3 3 26|60 64 58 53 63 62 67 70 60 82 70 70 70 74
i272712|Stroud|Elliot|Sweden|LB LM LW|179|10 74 86 67 69 71 68 76 85 92 -1 3 4 24|65 75 63 73 65 67 65 83 75 78 66 61 72 58
i202693|Crooks|Matt|England|AM CM DM|179|11 71 54 69 68 69 67 85 54 82 1 2 3 32|73 58 52 58 67 70 66 80 85 63 69 65 70 90
i246053|Gelhardt|Joe|England|AM RM CM RW|179|9 73 76 73 69 75 41 71 77 74 -1 3 3 24|61 66 67 68 69 74 72 76 70 82 66 33 40 70
i220031|McBurnie|Oli|Scotland|ST|179|7 75 59 76 66 71 36 84 56 75 1 3 3 30|80 51 55 75 69 77 61 85 87 61 66 28 32 87
i203042|Butland|Jack|England|GK|189|13 75 49 74 72 76 49 75 49 29 1 4 1 33|12 11 14 43 13 16 12 70 75 49 53 20 13 39 76 74 76 75 72
i277663|Belloumi|Mohamed|Algeria|RM RW|179|15 73 80 72 71 76 37 59 79 61 -1 3 4 24|40 73 68 58 74 71 80 60 58 83 67 33 40 58
i243608|Giles|Ryan|England|LB LM|179|16 72 86 60 71 73 62 67 84 82 -1 2 3 26|55 78 68 52 65 54 78 66 63 81 67 62 65 56
i240925|Millar|Liam|Canada|LM LW|179|17 72 85 66 66 75 52 59 86 70 1 3 4 26|55 67 56 56 66 66 69 69 54 84 59 53 54 55
i218659|Targett|Matt|England|LB LM CB|179|19 72 60 51 70 69 72 68 63 70 -1 2 3 30|66 78 68 51 44 47 75 70 68 62 65 74 72 63
i204936|Egan|John|Republic of Ireland|CB|186|21 72 50 46 52 59 73 76 49 65 1 3 2 33|73 32 29 42 40 41 36 77 81 53 66 71 73 77
i258433|Matazo|Eliot|Belgium|DM CM|179|23 70 68 60 67 73 67 72 71 63 1 3 3 24|55 61 45 45 62 58 65 75 77 77 70 68 71 72
i257271|Gourna-Douath|Lucas|France|DM CM|179|24 70 75 56 64 70 69 72 77 71 1 3 2 23|69 59 43 50 59 53 50 81 73 71 69 69 70 69
i268599|Zambrano|Óscar|Ecuador|DM CM|179|27 70 69 59 68 70 67 69 70 69 1 3 2 22|58 51 58 56 62 58 61 69 68 72 73 70 69 70
i207952|Ajayi|Semi|Nigeria|CB|186|12 70 67 48 52 59 69 78 64 68 1 2 2 32|73 43 36 32 59 42 40 84 83 54 61 66 69 76
i231777|Ömür|Abdülkadir|Turkey|RM AM CM RB|179|14 69 78 63 68 71 53 56 81 75 -1 3 4 27|50 65 71 55 69 60 74 61 46 85 65 54 55 56
i254529|Drameh|Cody|England|RB LB RM LM|179|18 69 82 37 58 69 66 72 81 75 1 3 2 24|61 62 33 42 33 29 55 78 69 79 62 61 70 72
i270209|Gyabi|Darko|England|CM DM AM|179|20 68 69 60 65 70 65 73 71 76 1 3 2 22|63 54 52 51 59 58 57 76 73 74 68 63 66 69
i274979|Hjertø-Dahl|Jens|Norway|CM DM|179|22 68 62 63 63 68 64 76 66 77 1 2 2 20|66 55 45 56 62 65 54 79 81 67 64 66 66 60
i220058|Phillips|Dillon|England|GK|189|25 66 48 65 62 66 46 65 48 38 1 3 1 31|12 19 20 27 18 15 19 59 58 30 18 14 20 19 66 65 66 65 62`,
IPS: `i243675|Scherpen|Kjell|Holland|GK|189|1 76 38 72 71 78 42 75 38 37 1 4 1 26|10 11 13 12 8 9 12 62 68 37 25 7 11 25 78 72 78 75 71
i246685|Davis|Leif|England|LB LM|179|3 75 79 54 76 73 70 72 78 82 -1 2 3 26|64 79 74 52 56 47 78 77 70 74 72 70 72 64
i235405|O’Shea|Dara|Republic of Ireland|CB|186|4 75 69 33 56 58 75 79 68 78 1 3 2 27|78 57 28 45 22 30 37 85 80 56 66 74 75 75
i231633|Diop|Issa|Morocco|CB|186|5 75 57 37 55 57 75 78 49 60 1 3 2 29|76 42 34 44 31 30 53 74 87 43 63 76 75 78
i223877|Furlong|Darnell|England|RB RM|179|2 73 73 45 61 70 69 78 71 85 1 3 3 30|73 69 36 49 40 38 57 83 76 71 58 68 69 74
i236699|Lukić|Saša|Serbia|DM CM|179|6 78 75 65 76 73 75 79 72 84 1 3 2 30|62 80 70 70 65 60 79 76 74 68 74 81 78 87
i234569|Florentino||Portugal|DM CM|179|10 77 48 53 68 72 78 74 46 70 1 3 2 27|67 59 44 41 58 46 65 68 75 68 76 83 79 80
i246321|Maeda|Daizen|Japan|LM LW ST AM|179|9 78 92 77 70 76 64 77 94 94 1 4 2 28|74 69 57 64 75 79 74 85 64 92 57 62 64 85
i256051|Núñez|Marcelino|Chile|AM DM CM|179|23 73 62 71 74 74 64 70 64 81 1 4 3 26|52 68 76 67 72 67 75 64 67 75 75 65 66 64
i261336|Philogene|Jaden|England|LM RM LW RW|179|8 76 84 73 71 79 41 66 83 70 1 5 4 24|44 73 58 61 76 74 76 67 67 84 63 33 45 59
i255434|Enciso|Julio César|Paraguay|AM ST|179|7 78 78 74 72 83 33 53 77 67 1 3 3 22|40 68 65 63 80 71 68 51 42 90 67 30 38 61
i206561|Walton|Christian|England|GK|189|13 73 40 72 72 73 38 72 40 31 -1 2 1 30|15 13 11 23 14 17 11 59 58 36 48 12 11 22 74 72 73 72 72
i267680|Fatawu|Abdul|Ghana|RM RW|179|11 75 84 74 72 78 47 67 89 67 -1 4 4 22|56 73 70 64 77 69 76 76 66 86 66 42 48 67
i242908|Clarke|Jack|England|LM LW|179|15 75 78 73 70 78 42 63 79 77 1 4 4 25|48 72 63 82 69 75 66 65 59 84 63 40 37 55
i239356|Matusiwa|Azor|Holland|DM CM|179|16 75 57 53 67 69 73 79 61 83 1 3 3 28|59 52 52 50 54 46 54 70 75 75 73 75 75 84
i76803|Emersonn||Brazil|ST|179|17 74 81 72 61 76 30 73 79 71 1 3 3 22|68 58 48 66 65 74 62 83 78 79 48 21 28 62
i248602|Greaves|Jacob|England|CB LB|186|19 74 66 40 63 64 74 78 67 71 -1 2 2 25|71 60 28 34 38 35 61 81 80 56 68 74 74 79
i235458|Kipré|Cédric|Côte d Ivoire|CB|186|21 74 68 36 50 55 72 87 65 77 1 2 2 29|72 39 32 36 29 33 37 86 93 40 54 72 73 84
i75318|Ouattara|Abdoul|Côte d Ivoire|RM CM RB DM|179|24 73 76 59 69 74 47 64 77 65 1 2 3 20|50 73 42 47 56 64 52 68 64 75 62 46 52 63
i233851|Taylor|Jack|Republic of Ireland|DM CM AM|179|27 72 69 68 68 70 69 74 68 78 1 4 3 28|69 60 54 47 75 66 63 75 72 71 70 68 71 74
i250816|Mehmeti|Anis|Albania|AM LM CM LW|179|12 72 76 70 68 74 54 66 78 74 1 3 3 25|52 67 65 66 70 71 67 69 63 81 63 56 56 63
i223909|Palmer|Alex|England|GK|189|14 71 37 70 70 71 38 70 37 27 1 3 1 30|12 14 17 27 14 14 15 60 63 34 22 10 12 20 72 70 71 70 70
i265801|McAteer|Kasey|Republic of Ireland|RM RW AM CM|179|18 71 81 67 66 71 54 64 83 68 1 3 3 24|61 63 54 56 64 69 65 76 61 74 67 43 57 65
i213418|Akpom|Chuba|England|ST AM|179|20 71 74 70 59 70 31 73 73 69 1 3 3 30|72 52 46 66 68 71 55 85 78 74 51 29 31 64
i231005|Ogbene|Chiedozie|Republic of Ireland|RM RW|179|22 70 89 63 64 70 63 70 87 69 1 4 3 29|62 67 58 51 62 63 66 82 71 78 57 62 65 65
i71110|Egeli|Sindre Walle|Norway|RM RW|179|25 70 84 62 62 71 25 64 85 73 -1 3 3 20|28 64 41 49 62 64 48 61 63 78 59 23 24 58`,
ATM: `i200389|Oblak|Jan|Slovenia|GK|189|13 88 42 90 79 87 46 86 42 42 1 3 1 33|15 13 14 11 12 11 13 72 78 64 40 24 14 36 85 90 87 86 79
i210035|Grimaldo||Spain|LM LB AM|179|1 85 73 77 87 85 72 65 76 86 -1 2 4 30|44 91 92 70 83 73 89 60 53 85 86 79 73 69
i247103|Hancko|Dávid|Slovakia|CB LB|186|3 83 77 67 74 75 83 84 77 79 -1 3 2 28|82 68 72 69 68 64 60 86 87 73 76 80 84 81
i232488|Romero|Cristian|Argentina|CB|186|4 82 64 48 62 64 83 81 63 69 1 2 3 28|86 42 38 40 36 48 54 87 83 64 70 84 81 91
i226161|Marcos Llorente||Spain|RB RM CM|179|5 85 91 79 80 82 79 83 90 93 1 4 3 31|69 80 63 65 79 80 80 85 78 83 78 82 84 81
i244669|Hjulmand|Morten|Denmark|DM CM|179|8 83 70 76 78 77 80 84 69 91 1 4 3 27|68 72 61 54 80 76 70 79 81 70 80 83 82 83
i272449|Pablo Barrios||Spain|CM DM|179|6 83 80 71 78 83 75 78 79 87 1 3 3 23|55 66 53 60 74 70 66 75 73 80 82 84 80 78
i257279|Álex Baena||Spain|LM CM AM LW|179|2 83 78 75 83 82 66 68 78 78 1 4 3 25|58 86 80 68 76 75 80 71 60 81 83 69 66 76
i230899|Lookman|Ademola|Nigeria|ST AM LM LW|179|11 83 86 83 73 84 32 68 89 75 1 4 4 28|71 66 56 68 80 84 72 81 63 89 62 35 23 68
i216549|Sørloth|Alexander|Norway|ST RW RM|179|10 83 75 83 71 74 37 83 71 77 -1 4 3 30|86 66 60 70 77 85 74 92 90 56 59 36 23 69
i246191|Alvarez|Julián|Argentina|ST AM|179|19 86 86 86 82 87 58 77 87 82 1 4 4 26|77 78 89 78 86 86 87 87 72 87 78 52 59 83
i214979|Musso|Juan|Argentina|GK|189|9 82 46 82 73 83 46 81 46 35 1 3 1 32|15 20 12 25 14 18 16 68 70 32 24 18 14 27 80 82 83 81 73
i253396|Giuliano||Argentina|RM RW LM LW|179|7 82 92 76 75 80 57 83 94 91 1 3 3 23|67 78 46 62 68 78 70 87 79 85 65 60 60 82
i216460|Giménez|José María|Uruguay|CB|186|15 82 68 46 60 62 83 80 66 64 1 3 2 31|82 47 44 40 48 37 37 87 85 60 72 83 83 87
i266039|Pubill||Spain|CB RB|186|16 81 79 56 71 74 81 82 77 81 1 3 2 23|84 69 43 41 52 52 61 92 83 76 75 80 81 78
i193747|Koke||Spain|CM DM|179|17 81 50 72 84 77 76 77 54 81 1 4 3 34|61 85 77 67 74 68 84 69 75 57 83 79 80 78
i233486|Le Normand|Robin|Spain|CB|186|21 81 66 31 60 63 81 80 65 69 1 3 2 29|84 35 25 34 22 26 43 88 86 53 73 79 81 79
i259516|Johnny Cardoso||United States|DM CM|179|23 80 74 67 75 77 79 78 74 75 1 2 3 24|75 65 66 62 68 63 69 84 79 73 78 83 80 77
i243780|Lee Kang In||Korea Republic|RW AM RM CM|179|24 80 72 76 81 83 52 63 75 72 -1 3 4 25|65 82 77 71 75 76 83 70 55 86 79 55 55 72
i213565|Lemar|Thomas|France|CM AM LM DM|179|27 77 72 74 78 79 67 61 75 65 -1 3 4 30|54 78 77 69 76 72 82 65 57 81 77 75 76 63
i263701|Vargas|Obed|Mexico|DM CM LM LW|179|12 72 73 54 67 72 67 64 75 78 1 3 3 21|48 54 44 47 50 52 56 61 55 79 72 72 70 70
i278523|Rodri Mendoza||Spain|CM AM|179|14 71 69 64 71 73 66 66 68 66 1 3 3 21|48 68 67 42 66 65 66 62 65 74 71 67 68 69
i265396|Carlos Martín||Spain|LW RW ST LM|179|18 70 76 70 64 70 40 68 74 67 1 4 3 24|65 64 63 69 65 72 64 75 69 72 52 44 40 65
i264738|Arnau Ortiz||Spain|LM LW|179|20 69 78 68 65 69 31 54 79 58 1 3 3 24|57 65 50 66 65 70 65 69 55 76 63 19 31 44
i73558|Purić|Aleksa|Serbia|CB|186|22 67 64 41 53 50 66 73 66 54 1 3 2 23|68 49 35 50 21 43 36 81 85 59 62 66 66 63
i80673|Salvi Esquivel||Spain|GK|189|25 64 15 63 60 63 15 62 15 17 -1 1 1 20|12 10 14 12 6 6 13 48 56 30 18 13 14 20 63 63 63 62 60`,
BAR: `i259532|Joan García||Spain|GK|189|1 86 48 85 80 88 46 84 48 35 1 3 1 25|12 13 12 18 9 6 12 65 59 59 49 13 13 30 85 85 88 84 80
i210514|João Cancelo||Portugal|LB RB RM LM|179|3 83 84 72 84 85 77 72 86 80 1 4 4 32|72 87 69 52 79 69 87 82 65 79 79 77 79 76
i278046|Pau Cubarsí||Spain|CB|186|4 86 78 44 69 77 85 81 75 75 1 4 2 19|82 31 33 41 36 41 22 88 83 67 88 85 86 82
i245037|Eric García||Spain|CB RB DM CM|186|5 85 79 58 77 76 86 82 77 80 1 3 2 25|78 67 31 44 52 60 67 87 81 70 83 87 87 84
i241486|Koundé|Jules|France|RB CB RM|179|2 85 82 53 74 78 83 83 85 85 1 3 3 27|78 75 26 43 48 57 64 91 84 71 75 83 84 78
i251854|Pedri||Spain|CM DM AM|179|8 90 76 75 89 91 77 75 77 89 1 4 4 23|50 79 72 53 81 75 88 70 70 92 91 84 84 73
i231866|Rodri||Spain|DM CM|179|6 90 62 78 86 81 85 81 61 81 1 4 3 30|79 79 64 62 86 74 85 80 80 55 91 84 88 85
i228702|de Jong|Frenkie|Holland|CM DM AM|179|11 86 77 70 85 84 77 77 76 87 1 3 4 29|72 78 64 53 69 73 84 81 73 87 88 80 79 75
i233419|Raphinha||Brazil|LW RW AM LM|179|9 88 91 86 85 87 54 76 90 91 -1 4 4 29|74 86 84 81 84 88 85 83 67 88 80 58 55 79
i242964|Gordon|Anthony|England|LW ST LM|179|7 82 91 78 77 82 50 71 89 81 1 3 3 25|59 80 66 84 76 78 82 75 61 78 70 40 56 80
i277643|Lamine Yamal||Spain|RW RM|179|10 90 86 84 87 93 38 61 89 76 -1 3 5 19|33 88 74 79 86 84 89 65 60 94 84 38 47 45
i186153|Szczęsny|Wojciech|Poland|GK|189|13 81 33 79 74 81 36 82 33 45 1 3 1 36|16 12 14 18 14 12 16 63 65 55 62 15 13 40 78 79 81 82 74
i277179|Fermín||Spain|AM CM LM|179|15 85 81 84 80 84 63 72 78 88 1 4 3 23|76 70 69 63 85 86 69 79 62 83 81 68 74 77
i244260|Dani Olmo||Spain|AM CM LM LW|179|16 84 74 79 82 85 51 59 77 68 1 4 4 28|43 76 72 70 80 79 75 61 56 86 83 59 53 54
i264240|Gavi||Spain|CM DM LM AM|179|17 83 76 66 78 85 68 70 77 84 1 3 3 22|42 69 47 51 70 71 74 62 58 86 82 79 78 85
i263578|Balde||Spain|LB LM|179|19 82 90 52 75 79 77 69 90 77 -1 4 3 22|68 80 28 43 43 55 69 81 69 81 72 78 80 55
i251852|Adeyemi|Karim|Germany|RM LW AM RW|179|21 82 95 80 72 82 36 69 96 77 -1 3 3 24|75 73 62 70 76 81 69 93 67 86 69 31 34 59
i74462|Gerard Martín||Spain|CB LB LM|186|23 79 74 53 75 70 80 79 72 73 -1 3 3 24|70 76 59 48 57 44 75 82 82 60 75 82 82 79
i213661|Christensen|Andreas|Denmark|CB CM DM|186|24 79 72 32 67 69 81 71 66 58 1 3 2 30|78 51 39 36 20 36 41 83 76 55 79 80 81 72
i74463|Marc Bernal||Spain|DM CM|179|27 78 71 62 73 77 73 79 66 79 -1 3 3 19|52 63 54 51 55 69 63 72 83 73 76 77 75 73
i272600|Marc Casadó||Spain|DM CM|179|12 78 59 64 72 77 76 63 65 68 1 4 3 22|62 53 53 51 65 64 64 65 55 77 78 76 78 78
i265600|Bardghji|Roony|Sweden|RW RM|179|14 74 76 71 70 78 27 58 75 62 -1 4 4 20|25 73 63 63 74 72 71 53 55 87 63 23 31 60
i278923|Héctor Fort||Spain|RB LB RM CM|179|18 72 84 60 66 70 67 66 82 65 1 3 3 20|64 71 38 48 55 67 65 77 63 70 65 68 68 70
i81863|Xavi Espart||Spain|RB DM CM|179|20 67 77 46 64 66 64 56 75 55 1 4 3 19|62 63 46 41 41 48 59 67 54 64 64 65 65 57
i88043|Bisiwu|Jesse Eugen|Belgium|LW RW ST LM|179|22 67 86 62 59 72 32 59 87 63 1 4 4 18|60 61 65 53 60 63 58 76 59 87 55 35 28 48`,
DEP: `i258466|Leo Román||Spain|GK|189|1 77 49 74 73 78 49 75 49 44 1 3 1 26|12 14 12 15 10 12 14 67 68 50 25 14 14 23 78 74 78 75 73
i220651|Angeliño||Spain|LB LM|179|3 78 70 70 79 80 74 65 77 77 -1 3 4 29|67 81 76 56 67 68 83 70 54 84 80 75 75 76
i268082|Noubi|Lucas|Belgium|CB RB DM|186|5 73 74 26 55 65 71 79 75 70 1 3 2 21|65 44 20 34 23 26 34 91 85 65 62 72 73 74
i198023|Ximo Navarro||Spain|RB CB|179|17 72 73 58 63 69 71 77 71 78 1 3 3 36|68 62 42 55 59 55 60 78 75 73 62 73 72 78
i239403|Loureiro||Spain|CB RB DM|186|4 73 72 51 57 69 73 79 69 82 1 3 2 29|69 63 37 44 44 55 38 80 81 67 61 75 73 70
i260877|Villares||Spain|CM DM|179|6 73 74 66 70 70 71 79 74 85 1 3 3 30|68 57 65 68 68 66 58 81 78 75 74 74 72 75
i278096|Amatucci|Lorenzo|Italy|CM DM|179|10 73 72 55 72 74 74 72 67 86 1 3 2 22|52 65 62 50 53 55 62 65 67 84 75 77 77 70
i264492|Yeremay||Spain|LM ST AM LW|179|8 77 86 74 73 80 22 55 85 73 1 3 4 23|32 73 59 76 76 72 75 57 51 93 73 24 20 44
i260463|Mario Soriano||Spain|AM CM ST DM|179|7 75 81 72 72 77 54 72 80 72 1 3 3 24|42 67 65 60 72 70 66 70 77 84 73 57 56 58
i277069|Luismi Cruz||Spain|RW AM LW RM|179|11 74 88 62 71 77 48 60 92 65 -1 3 3 25|44 72 66 55 62 62 72 68 60 88 66 44 52 54
i188567|Aubameyang|Pierre-Emerick|Gabon|ST|179|9 79 82 81 71 78 36 63 74 60 1 4 4 37|73 72 75 81 77 82 76 79 70 69 64 42 35 43
i236515|Álvaro Ferllo||Spain|GK|189|13 74 44 71 69 74 47 74 44 37 1 3 1 28|9 9 13 14 5 8 14 59 59 68 26 14 11 22 73 71 74 74 69
i269228|Alti||Spain|RB RM RW|179|2 73 76 66 71 73 68 68 76 80 1 3 3 25|63 74 48 45 63 65 73 74 62 67 65 69 68 66
i255580|Quagliata|Giacomo|Italy|LB LM LW|179|15 73 81 53 66 69 66 72 84 90 -1 3 2 26|54 69 38 43 48 50 63 70 59 82 59 68 69 83
i278035|Mella||Spain|RM RB LM RW|179|16 73 92 67 64 74 25 56 91 79 -1 4 4 21|48 67 47 50 67 66 68 66 54 92 59 21 24 31
i251599|Riki||Spain|CM DM|179|19 72 68 66 70 72 59 63 72 79 1 3 3 28|46 62 68 65 69 66 66 61 58 81 72 66 66 57
i262398|Eddahchouri|Zakaria|Holland|ST|179|21 72 65 72 66 67 43 73 66 67 1 3 3 26|72 52 50 65 68 74 60 81 78 62 67 34 38 68
i278001|Dani Barcia||Spain|CB|186|23 71 58 51 51 62 70 73 62 61 -1 3 2 23|72 27 33 32 49 51 27 80 77 61 64 70 72 75
i72246|Asp-Jensen|Jonathan|Denmark|LW AM CM LM|179|24 69 70 64 69 69 54 59 77 69 1 5 3 20|53 64 47 45 64 67 64 66 57 75 66 56 56 48
i203733|José Ángel||Spain|DM CM|179|27 69 55 60 64 64 64 77 54 90 -1 3 2 34|48 51 69 59 67 54 64 61 75 62 68 66 67 69
i82172|Nsongo|Bil|Cameroon|ST|179|12 69 71 68 56 68 29 76 72 64 1 3 3 21|66 40 40 65 64 69 54 84 86 81 54 28 19 63
i212453|Germán Parreño||Spain|GK|189|14 68 37 69 64 67 36 68 37 33 1 3 1 33|19 30 14 24 12 11 28 62 65 41 40 21 13 38 66 69 67 68 64
i266159|Arnau Comas||Spain|CB|186|18 68 64 35 57 54 68 73 63 63 1 3 2 26|66 44 26 42 29 34 48 78 81 64 63 65 71 65
i260144|Patiño|Charlie|England|CM DM AM|179|20 67 63 48 67 67 64 67 70 82 -1 3 2 22|59 64 62 52 41 46 64 65 59 78 69 68 65 68
i76409|Ede|Bright|Poland|CB|186|22 66 75 37 49 50 65 71 72 58 -1 3 2 19|64 40 36 35 40 30 35 81 80 52 55 67 68 62
i79222|Jairo Noriega||Spain|AM CM|179|25 64 68 58 63 65 54 59 68 51 -1 3 3 23|56 59 55 59 58 60 61 67 65 65 62 45 59 53`,
RMA: `i192119|Courtois|Thibaut|Belgium|GK|189|1 90 42 89 78 90 46 90 42 38 -1 3 1 34|13 14 20 27 17 14 19 68 70 63 35 15 18 23 87 89 90 90 78
i239231|Cucurella||Spain|LB|179|3 86 75 64 79 78 84 78 77 89 -1 3 3 28|73 80 63 57 63 61 79 86 69 82 79 84 86 85
i240130|Éder Militão||Brazil|CB|186|4 84 79 54 71 72 85 82 78 84 1 3 2 28|86 69 40 60 55 48 60 91 79 66 76 84 85 83
i237678|Konaté|Ibrahima|France|CB|186|2 84 77 34 65 68 84 85 69 75 1 3 3 27|82 49 27 41 31 29 50 83 91 50 76 82 86 84
i239053|Valverde|Federico|Uruguay|CM RB RM DM|179|8 87 90 84 83 81 81 85 87 94 1 4 3 28|65 75 73 59 92 79 74 84 82 77 88 84 83 82
i241637|Tchouaméni|Aurélien|France|DM CM CB|179|6 84 74 70 79 77 83 82 75 83 1 3 3 26|75 68 53 55 75 65 76 85 82 71 84 85 85 81
i218667|Bernardo Silva||Portugal|CM DM RW RM|179|11 84 50 77 84 87 71 65 55 87 -1 2 4 32|53 82 67 64 79 77 83 54 49 92 84 72 77 78
i231747|Mbappé|Kylian|France|ST LW|179|10 91 96 91 80 92 29 76 97 83 1 4 5 27|78 74 70 86 86 95 80 90 77 93 74 19 34 61
i252371|Bellingham|Jude|England|AM CM LM ST|179|5 90 79 86 83 88 79 85 80 93 1 4 4 23|77 68 68 74 89 86 75 86 80 83 87 79 81 85
i78012|Diomande|Yan|Côte d Ivoire|RW LW RM LM|179|9 84 93 77 75 87 47 70 93 78 1 4 4 19|64 76 55 61 73 81 74 83 73 87 66 41 43 50
i238794|Vini Jr.||Brazil|LW ST LM|179|7 89 93 85 80 91 31 71 94 84 1 4 5 26|50 80 62 76 87 87 81 75 68 94 77 26 41 62
i243952|Lunin|Andriy|Ukraine|GK|189|13 80 39 78 79 81 37 79 39 32 1 3 1 27|12 15 15 19 7 8 14 62 61 36 26 19 13 22 80 78 81 79 79
i231281|Alexander-Arnold|Trent|England|RB RM|179|15 84 75 72 89 80 77 72 71 83 1 4 3 27|69 93 85 66 76 64 91 74 68 73 92 80 78 69
i243812|Rodrygo||Brazil|LW RW ST LM|179|16 84 87 77 79 87 33 63 88 76 1 4 4 25|67 78 77 80 76 79 82 76 59 86 72 25 39 52
i233096|Dumfries|Denzel|Holland|RB RM|179|17 83 82 70 74 79 78 87 75 90 1 3 2 30|82 80 45 51 61 75 72 91 86 72 74 78 78 84
i205452|Rüdiger|Antonio|Germany|CB|186|19 83 75 54 71 69 83 85 68 69 1 3 2 33|83 67 56 40 65 40 50 89 89 55 79 80 84 92
i264309|Güler|Arda|Turkey|RM CM AM RW|179|21 83 77 79 85 84 55 57 78 77 -1 3 4 21|41 82 77 71 83 77 85 58 50 84 84 58 62 51
i248243|Camavinga|Eduardo|France|CM DM LB|179|23 81 79 67 80 82 78 80 80 84 -1 3 4 23|64 77 59 62 70 64 74 81 79 82 84 80 81 79
i268889|Álvaro Carreras||Spain|LB CB LM|179|24 81 86 66 77 80 75 81 84 89 -1 4 3 23|59 78 45 43 63 66 79 80 77 80 76 80 78 81
i278349|Huijsen|Dean|Spain|CB|186|27 81 72 55 72 72 82 77 69 68 1 5 2 21|83 50 49 68 64 44 65 87 80 54 82 81 82 79
i231410|Brahim||Morocco|RM LM ST RW|179|12 81 80 73 78 84 33 63 81 72 1 5 4 27|30 76 61 58 74 75 74 61 62 88 76 35 29 55
i228618|Mendy|Ferland|France|LB|179|14 80 80 62 74 75 78 81 80 79 -1 5 3 31|70 74 45 49 64 59 72 85 82 77 75 79 80 79
i272505|Endrick||Brazil|ST RW AM RM|179|18 79 87 81 66 80 30 73 88 69 -1 2 4 20|70 52 71 68 81 80 76 85 75 88 59 20 30 69
i75605|Asencio||Spain|CB RB|186|20 78 84 43 61 72 77 79 81 74 1 3 2 23|79 34 25 51 48 35 40 91 78 68 79 76 78 83
i70967|Carlos Espí||Spain|ST|179|22 77 77 77 60 69 38 80 75 76 1 4 3 21|85 42 53 70 73 79 59 94 86 67 55 31 34 68
i272503|Sergio Mestre||Spain|GK|189|25 60 47 59 58 64 44 61 47 22 1 2 1 21|10 11 10 16 6 7 11 59 61 45 42 11 9 19 61 59 64 61 58`,
ATH: `i230869|Unai Simón||Spain|GK|189|1 85 48 81 76 85 49 82 48 44 1 3 1 29|18 16 14 24 13 14 20 74 76 37 34 26 18 29 84 81 85 82 76
i183512|Yuri Berchiche||Spain|LB LM|179|3 79 77 68 75 74 77 81 78 79 -1 3 3 36|70 76 55 59 76 61 80 84 81 74 70 78 78 81
i212218|Laporte|Aymeric|Spain|CB|186|4 84 53 52 76 70 85 79 49 69 -1 3 2 32|84 59 69 44 56 45 61 81 84 54 83 85 84 79
i227950|Yeray||Spain|CB|186|5 80 64 49 73 66 82 75 63 67 1 3 2 31|75 64 51 61 43 42 58 79 76 60 79 84 82 83
i248550|Vivian||Spain|CB RB|186|2 82 76 50 61 68 82 83 77 79 1 2 2 27|78 51 22 64 33 52 28 90 83 66 67 84 84 85
i279604|Jauregizar||Spain|CM DM|179|8 79 75 72 76 77 78 80 76 86 1 4 3 22|71 66 69 55 77 71 73 83 75 78 75 84 81 85
i205157|Ruiz de Galarreta||Spain|DM CM|179|6 79 50 65 79 80 75 70 54 82 1 3 3 33|51 76 68 47 69 62 73 59 62 80 81 75 79 80
i256516|Nico Williams||Spain|LW LM|179|10 84 93 77 79 86 37 67 94 81 1 5 4 24|62 82 72 71 74 79 81 78 61 92 75 40 33 64
i244675|Sancet||Spain|AM CM ST DM|179|11 82 75 80 80 84 69 81 73 83 1 4 4 26|79 75 63 79 79 80 82 86 80 83 80 70 67 79
i216201|Iñaki Williams||Ghana|RW ST RM|179|9 80 92 79 74 77 47 83 91 84 1 3 4 32|76 76 58 71 73 79 80 95 85 75 68 38 55 76
i231184|Guruzeta||Spain|ST|179|7 78 71 78 73 78 52 79 72 79 1 4 3 29|81 69 52 71 74 79 74 89 79 75 69 52 53 74
i271034|Álex Padilla||Mexico|GK|189|13 69 37 68 63 71 34 68 37 22 1 3 1 23|8 13 11 16 8 6 12 58 62 35 20 8 15 26 71 68 71 68 63
i225201|Berenguer||Spain|RW LM AM RM|179|15 79 81 78 77 80 67 68 83 79 1 4 3 31|73 79 77 72 79 78 80 79 59 86 70 69 68 76
i259524|Aitor Paredes||Spain|CB|186|16 78 64 42 53 57 79 77 60 73 1 3 2 26|79 30 32 40 54 29 24 82 79 55 62 81 79 77
i263617|Beñat Prados||Spain|DM CM CB|179|17 77 67 62 71 75 76 75 68 78 1 3 2 25|70 65 49 47 63 60 60 75 72 77 75 76 78 80
i239614|Areso||Spain|RB RM|179|19 76 80 45 71 74 70 77 79 83 1 2 3 27|62 77 31 36 46 37 73 79 74 78 64 69 75 75
i253130|Robert Navarro||Spain|RW RM LW LM|179|21 76 84 71 70 78 45 66 81 73 1 3 4 24|49 65 61 67 71 72 73 68 62 79 64 54 53 68
i241049|Gorosabel||Spain|RB|179|23 76 76 51 70 72 74 68 75 67 1 2 2 30|70 74 39 38 58 48 63 76 66 69 70 74 77 71
i279026|Hugo Rincón||Spain|RB RM RW|179|24 75 83 64 69 72 69 75 81 82 1 2 2 23|62 72 45 55 66 62 68 80 73 72 66 71 71 69
i271302|Álvaro Djaló||Spain|RW LW ST RM|179|27 74 87 68 69 77 50 54 88 59 1 3 3 27|52 67 77 72 70 71 77 67 52 84 63 52 45 49
i75263|Peio Canales||Spain|AM CM|179|12 73 68 71 72 72 64 73 66 81 1 4 3 21|51 68 63 62 75 69 68 65 69 73 72 67 66 75
i70344|Boiro|Adama|Senegal|LB LM LW|179|14 73 77 59 66 70 70 74 78 76 -1 3 3 24|65 71 45 44 56 57 69 80 75 70 61 70 71 66
i78550|Rego||Spain|DM CM|179|18 73 61 55 65 67 73 75 56 71 1 3 2 23|64 60 43 52 58 52 44 72 76 60 62 75 76 79
i247328|Unai Vencedor||Spain|DM CM|179|20 72 60 68 73 73 67 72 67 77 1 4 3 25|54 65 79 58 75 65 78 68 72 78 74 69 70 69
i76945|Maroan||Morocco|ST|179|22 71 68 71 58 67 33 82 67 68 1 3 3 25|75 51 55 65 66 70 55 88 92 62 45 41 22 71
i79582|Mikel Santos||Spain|GK|189|25 63 35 64 60 63 33 66 35 25 -1 2 1 21|11 12 13 16 11 6 15 54 57 38 17 18 11 25 65 64 63 66 60`,
BET: `i246657|Álvaro Valles||Spain|GK|189|1 77 40 76 77 79 41 77 40 40 1 4 1 29|10 16 8 14 8 6 15 62 65 38 56 15 10 22 77 76 79 77 77
i246606|Fran García||Spain|LB LM|179|3 77 87 50 69 75 71 74 88 83 -1 3 3 27|54 72 36 39 53 42 69 77 71 79 61 73 79 69
i198141|Bartra||Spain|CB|186|4 79 67 59 70 71 80 76 68 67 1 3 3 35|78 57 51 52 63 55 66 84 80 67 77 83 79 76
i212602|Diego Llorente||Spain|CB|186|5 79 59 41 63 68 81 76 62 65 1 3 2 33|77 55 35 53 37 39 30 82 78 56 72 83 81 84
i241867|Aitor Ruibal||Spain|RM RB LM LB|179|2 77 80 76 73 75 69 70 79 67 1 3 3 30|72 75 54 61 79 77 67 81 69 70 69 70 69 72
i226456|Fornals||Spain|CM AM DM|179|8 81 66 75 83 80 74 72 67 81 1 3 4 30|50 85 70 55 75 76 80 65 66 76 83 78 76 76
i197781|Isco||Spain|AM CM DM|179|6 83 57 78 85 86 59 60 57 67 1 4 5 34|55 84 76 85 77 77 85 60 55 82 83 63 62 63
i226226|Lo Celso|Giovani|Argentina|AM CM DM|179|10 80 74 77 82 81 67 68 75 67 -1 3 4 30|64 79 84 65 82 75 82 73 65 79 81 69 71 76
i264432|Abde||Morocco|LW LM|179|11 81 89 75 73 84 37 70 90 78 1 3 4 24|50 71 65 53 74 78 68 73 65 84 68 18 55 73
i237034|Cucho Hernández||Colombia|ST AM|179|9 79 81 78 75 81 45 78 84 80 1 4 4 27|77 68 74 70 79 79 74 90 76 81 76 35 43 78
i255475|Antony||Brazil|RW RM|179|7 81 85 81 79 82 48 71 86 76 -1 2 5 26|45 79 75 66 83 81 84 70 65 90 77 53 52 82
i258534|Diego Conde||Spain|GK|189|13 76 44 74 68 77 43 75 44 39 1 3 1 27|14 15 20 21 9 11 22 63 62 58 25 14 9 21 74 74 77 75 68
i277537|Natan||Brazil|CB|186|15 79 66 33 59 66 79 80 66 73 -1 2 2 25|77 39 37 47 26 27 35 85 83 55 62 81 79 82
i235945|Marc Roca||Spain|DM CM|179|16 78 55 66 75 74 76 73 48 68 -1 3 3 29|69 67 52 68 68 63 66 69 75 65 80 77 78 74
i245902|Parrott|Troy|Republic of Ireland|ST AM|179|17 78 74 78 66 77 45 74 79 77 1 4 3 24|71 52 57 79 74 79 70 83 72 75 63 36 43 71
i246608|Fidalgo||Mexico|CM AM DM|179|19 77 77 67 77 80 60 65 76 80 1 4 4 29|58 68 67 69 68 66 73 69 57 83 78 64 63 64
i203747|Héctor Bellerín||Spain|RB RM|179|21 76 78 54 70 74 72 65 77 69 1 2 3 31|60 75 50 62 43 59 69 72 60 71 66 73 74 69
i252324|Riquelme||Spain|LM AM RM LW|179|23 76 80 72 73 76 50 58 80 65 1 3 3 26|51 73 56 55 76 71 73 64 53 80 71 52 48 59
i267860|Gómez|Valentín|Argentina|CB LB|186|24 76 78 33 64 71 76 76 77 80 -1 2 2 23|75 57 29 36 29 25 48 84 71 78 70 77 77 80
i267430|Deossa|Nelson|Colombia|DM CM AM|179|27 75 77 76 72 74 73 78 77 76 -1 3 3 26|69 67 61 66 84 69 73 83 78 72 73 73 75 80
i241184|Junior Firpo||Dominican Republic|LB LM|179|12 74 76 61 70 70 72 73 78 67 -1 3 3 30|72 71 48 47 57 62 63 84 73 67 64 71 74 76
i273849|Bernal|Facundo|Uruguay|DM CM|179|14 74 70 59 69 70 70 76 67 76 1 3 2 23|69 59 55 56 57 59 61 78 78 70 73 73 72 69
i252865|Iker Losada||Spain|AM LM CM LW|179|18 72 69 71 70 73 40 58 70 55 1 3 3 25|64 70 68 68 70 71 71 70 61 77 67 53 28 50
i76739|Pablo García||Spain|RW RM LM LW|179|20 70 79 70 66 71 43 67 79 59 -1 3 3 20|55 61 70 56 76 67 65 73 66 79 62 44 29 80
i76740|Ángel Ortiz||Spain|RB|179|22 70 81 49 64 68 64 64 80 71 1 3 2 22|52 68 41 39 42 48 65 67 59 74 60 67 67 67
i74717|Manu González||Spain|GK|189|25 64 20 60 60 68 24 60 20 23 1 3 1 19|11 15 13 16 7 9 14 39 44 28 21 13 14 28 63 60 68 60 60`,
CEL: `i234102|Radu|Ionuț Andrei|Romania|GK|189|1 78 52 77 75 80 53 76 52 32 1 2 1 29|16 13 15 15 17 18 16 68 65 49 32 14 21 22 79 77 80 76 75
i192638|Marcos Alonso||Spain|CB LB|186|3 79 54 74 81 74 80 77 55 74 -1 3 3 35|79 83 83 79 75 70 84 80 77 63 76 80 80 80
i220821|Starfelt|Carl|Sweden|CB|186|4 78 73 31 58 69 78 80 68 77 1 3 2 31|77 35 24 39 23 25 33 85 81 67 66 77 79 78
i276745|Álvaro Núñez||Spain|RB RM CB CM|179|5 76 75 51 75 74 72 74 76 83 1 3 3 26|52 78 66 37 45 50 66 72 71 79 65 74 76 72
i72426|Javi Rueda||Spain|RB RM RW|179|2 76 88 64 71 74 70 67 88 72 1 2 2 24|56 75 47 49 61 67 65 75 62 77 65 72 71 73
i231591|Javi Galán||Spain|LB LM|179|8 77 77 57 75 77 74 72 79 76 -1 2 4 31|70 77 70 57 56 50 72 78 67 75 75 73 77 80
i235522|Aleix Febas||Spain|CM DM|179|6 79 74 68 78 82 70 71 73 84 1 3 3 30|36 69 64 59 66 72 70 60 66 90 77 77 77 72
i259233|Moriba|Ilaix|Guinea|CM DM|179|11 78 72 71 73 76 76 79 76 81 1 4 4 23|67 60 59 55 73 73 62 81 78 70 78 79 79 77
i252866|Carreira||Spain|RB RM LM LB|179|9 76 76 58 73 76 71 66 78 76 1 3 3 25|65 76 34 39 57 64 70 75 63 75 67 73 73 59
i192629|Iago Aspas||Spain|RW ST AM RM|179|10 81 72 84 81 83 37 62 75 49 -1 4 3 39|77 79 83 87 84 84 81 80 63 80 77 39 25 69
i224179|Borja Iglesias||Spain|ST|179|7 80 62 83 71 74 40 77 59 64 1 3 3 33|83 54 68 89 78 83 51 85 84 53 72 32 36 73
i243647|Bayındır|Altay|Turkey|GK|189|13 75 30 72 70 77 30 75 30 31 1 2 1 28|14 11 14 16 11 10 10 61 68 51 45 14 13 28 77 72 77 75 70
i219985|Vecino|Matías|Uruguay|CM DM AM|179|15 76 53 73 74 76 77 73 52 56 1 3 3 35|83 69 58 56 77 68 64 82 77 67 75 82 75 81
i263227|Swedberg|Williot|Sweden|LW CM AM LM|179|16 76 74 71 75 78 61 62 75 78 1 4 3 22|60 72 51 60 68 73 76 69 56 84 72 65 70 57
i279027|Javi Rodríguez||Spain|CB RB|186|17 76 73 50 68 71 76 76 72 78 1 3 3 23|72 64 31 32 35 54 58 81 74 61 65 77 77 78
i266331|Hugo Álvarez||Spain|LM RM LW RW|179|19 75 69 68 73 76 62 59 71 62 1 3 3 23|55 75 46 63 62 73 64 65 57 73 72 69 65 59
i265800|Ferran Jutglà||Spain|ST RW LW AM|179|21 75 75 76 66 77 29 77 79 74 1 4 3 27|67 65 62 73 71 76 67 83 79 78 59 21 29 73
i277029|Miguel Román||Spain|CM DM|179|23 74 63 62 75 71 70 65 62 73 1 3 3 23|54 73 45 52 57 65 74 60 58 59 74 74 74 75
i272453|Pablo Durán||Spain|ST LW AM LM|179|24 74 71 75 65 73 36 67 70 69 1 3 3 25|68 58 59 63 76 76 60 73 67 66 64 33 28 62
i222572|Iván Villar||Spain|GK|189|27 72 32 70 70 73 32 70 32 30 1 2 1 29|16 13 15 23 15 12 20 54 52 38 22 18 15 18 70 70 73 70 70
i240654|Carles Pérez||Spain|RM LM RW LW|179|12 72 75 72 69 74 37 61 76 62 -1 2 4 28|60 68 67 59 74 69 64 73 62 77 65 23 37 53
i270860|El-Abdellaoui|Jones|Morocco|RW RM LM LW|179|14 72 86 66 64 72 30 60 85 63 1 2 3 20|54 67 46 49 60 69 63 69 55 80 58 20 37 65
i277969|Faye|Abdoulaye|Senegal|CB|186|18 71 76 34 52 64 71 72 74 65 -1 3 2 21|70 23 25 34 39 26 23 79 74 64 64 72 72 74
i72425|Yoel Lago||Spain|CB|186|20 71 61 26 57 58 72 71 55 64 1 3 2 22|73 49 22 45 18 25 33 76 75 52 63 71 74 69
i277649|Hugo González||Spain|RM RW LM RB|179|22 68 68 67 66 68 36 54 68 56 1 4 3 23|56 67 65 67 65 68 66 60 53 68 64 37 33 53`,
ESP: `i227290|Dmitrović|Marko|Serbia|GK|189|1 79 39 79 78 80 37 78 39 45 -1 2 1 34|20 30 18 58 17 20 20 71 79 32 40 17 22 40 78 79 80 78 78
i271121|Hartman|Quilindschy|Holland|LB|179|3 75 76 55 75 74 71 73 77 74 -1 3 3 24|52 75 68 47 54 59 77 71 70 75 77 73 74 81
i192816|Cabrera|Leandro|Uruguay|CB|186|4 76 46 45 60 55 77 81 52 74 -1 2 2 35|85 62 37 50 39 36 50 85 83 52 62 76 76 82
i240900|Unai Núñez||Spain|CB RB|186|5 75 62 24 51 51 75 76 54 68 1 2 2 29|75 34 22 31 17 18 27 78 79 33 60 75 74 76
i261654|Omar El Hilali||Morocco|RB CB DM|179|2 75 82 41 65 67 72 77 83 82 1 2 3 22|60 69 30 40 40 35 64 80 73 69 65 71 73 82
i260546|Urko González||Spain|DM CM|179|8 76 63 45 67 68 76 75 62 68 1 3 2 25|72 51 39 40 48 40 55 79 78 63 72 77 78 77
i244407|Pol Lozano||Spain|DM CM|179|6 75 64 60 72 68 72 71 62 81 1 3 3 26|58 70 54 50 65 52 65 65 63 69 75 74 74 81
i244622|Puado||Spain|LW ST AM LM|179|10 77 78 77 71 77 51 74 79 81 1 3 4 28|73 66 50 81 75 78 65 83 71 78 68 52 53 68
i229862|Edu Expósito||Spain|AM CM DM|179|11 77 65 74 80 78 73 69 64 75 1 5 3 30|62 81 70 69 78 72 78 68 65 74 79 76 75 74
i73505|Cala||Spain|AM ST RM RW|179|9 75 77 74 75 76 62 67 76 82 -1 3 3 26|55 74 66 68 72 74 74 70 60 80 74 63 58 63
i225926|Pere Milla||Spain|LM ST AM LW|179|7 75 73 75 73 74 55 70 74 76 -1 3 3 33|82 73 68 72 73 75 68 84 65 74 69 59 58 73
i258948|Fortuño||Spain|GK|189|13 65 44 64 64 65 42 65 44 31 1 3 1 24|13 14 11 19 6 9 13 57 55 45 25 9 14 33 63 64 65 65 64
i192678|Kike García||Spain|ST AM|179|15 75 45 78 66 69 44 73 39 55 1 4 3 36|81 55 55 80 76 78 56 79 81 56 58 40 40 76
i263676|Roberto Fernández||Spain|ST|179|16 74 77 74 65 71 53 78 75 82 1 3 3 24|73 59 46 72 67 75 59 83 75 65 62 55 56 78
i257063|Dolan|Tyrhys|England|RW RM LM LW|179|17 74 81 67 72 76 55 64 85 76 1 3 4 24|53 74 56 60 65 67 70 66 52 86 65 50 62 76
i258949|Jofre||Spain|RW RM LM LW|179|19 73 80 71 70 73 41 61 80 63 1 3 3 25|59 71 55 59 76 67 70 71 59 74 65 41 39 63
i276976|Javi Hernández||Spain|RM ST AM RW|179|21 73 73 71 72 75 37 53 75 58 -1 4 3 22|48 73 65 66 68 72 68 58 50 80 69 36 40 51
i279731|Gabriel Moscardo||Brazil|DM CM CB|179|23 72 64 52 62 71 70 78 58 70 1 3 3 20|63 47 39 45 55 48 55 82 81 78 70 71 75 77
i78282|Marcos Fernández||Spain|ST|179|24 72 73 72 62 72 32 74 75 73 1 3 3 23|67 55 57 72 70 72 60 79 75 71 60 29 30 69
i262479|Rubén Sánchez||Spain|RB RM RW|179|27 71 83 60 64 68 65 70 83 82 1 3 3 25|62 66 43 45 58 60 57 77 65 74 64 66 66 65
i245339|Drkušić|Vanja|Slovenia|CB RB|186|12 71 71 32 50 48 69 76 67 62 1 3 2 26|75 39 31 40 28 27 35 83 80 42 59 69 69 80
i263575|Riedel|Clemens|Germany|CB RB|186|14 70 60 30 58 58 70 70 54 60 1 3 2 23|67 50 21 35 30 19 40 78 73 62 64 71 71 74
i71972|Rafa Bauza||Spain|DM CM|179|18 68 63 63 66 65 66 68 60 68 1 3 2 21|67 66 46 50 68 58 65 69 67 52 65 65 67 72
i77703|Roger Hinojo||Spain|LB CB DM|179|20 68 78 44 63 66 63 63 75 74 -1 3 2 21|61 65 25 37 38 40 57 70 59 70 64 63 64 59
i71352|Llorenç Serred||Spain|GK|189|22 62 36 61 59 62 34 60 36 24 1 3 1 20|14 12 11 15 7 7 15 43 42 30 23 9 11 19 62 61 62 60 59`,
RAC: `i263880|Agirrezabala||Spain|GK|189|1 76 34 75 77 76 35 75 34 26 -1 3 1 25|7 16 9 13 10 7 8 58 60 33 40 12 13 24 76 75 76 75 77
i74606|Jorge Salinas||Spain|LB CB|179|3 72 73 49 68 68 69 73 72 75 -1 2 3 19|65 71 48 47 48 43 70 77 73 64 62 71 71 68
i81732|Pedro Felipe||Brazil|CB|186|4 69 72 49 56 63 67 71 67 53 1 3 2 22|71 48 38 46 40 46 42 82 79 68 61 66 68 72
i246455|Pablo Ramón||Spain|CB|186|5 69 60 40 59 62 69 71 57 72 1 3 2 25|68 47 38 48 40 34 50 72 72 64 64 70 71 68
i269197|Mantilla||Spain|RB DM|179|2 71 80 26 59 62 67 75 79 81 1 3 2 26|71 65 29 34 24 24 50 87 76 44 56 67 68 61
i273827|Puerta|Gustavo|Colombia|DM CM|179|15 74 63 64 72 74 69 78 66 80 1 3 2 23|61 69 67 54 66 62 72 75 77 79 73 70 70 78
i74881|Gueye|Maguette|Senegal|DM CM|179|17 69 53 52 59 62 68 70 57 63 -1 2 2 23|60 45 49 53 55 49 46 69 72 51 66 69 69 74
i243792|Iñigo Vicente||Spain|LM AM LW CM|179|10 77 79 71 77 77 47 70 79 79 1 4 4 28|44 77 76 73 73 74 75 66 69 83 74 53 53 60
i246928|Iván Martín||Spain|CM DM AM|179|6 77 70 71 78 78 69 63 72 76 -1 3 3 27|47 78 64 68 76 69 79 63 60 79 78 73 74 55
i190286|Sergio Canales||Spain|RM AM LM RW|179|8 78 77 76 80 77 63 70 77 67 -1 3 4 35|50 78 81 78 82 74 83 72 71 78 78 71 68 69
i193794|Villalibre||Spain|ST|179|9 74 70 76 56 70 39 83 68 70 -1 3 3 28|76 46 46 73 68 76 62 90 94 71 46 31 32 68
i74624|Eriksson|Simon|Sweden|GK|189|13 69 29 70 67 69 29 70 29 26 1 3 1 20|14 13 11 17 9 9 14 55 58 45 20 7 11 25 68 70 69 70 67
i246044|Andrés Martín||Spain|RW RM|179|11 77 84 76 74 77 35 73 83 78 -1 5 3 27|62 75 72 73 75 78 74 81 74 84 70 35 25 60
i269639|Arana||Spain|ST|179|7 70 70 69 55 70 33 69 66 70 1 3 3 26|70 39 55 70 63 72 45 75 73 77 54 20 36 55
i83120|Guliashvili|Giorgi|Georgia|ST|179|16 69 73 70 63 70 31 62 77 58 1 3 2 24|67 58 71 68 70 69 66 75 62 69 59 25 24 65
i243155|Manu Hernando||Spain|CB|186|19 69 59 42 50 63 69 74 53 71 1 3 2 28|68 44 49 42 51 34 45 74 80 72 54 68 69 65
i277597|González|Facundo|Uruguay|CB|186|21 69 45 32 51 48 69 73 54 63 -1 3 2 23|69 37 28 42 29 26 34 75 81 34 60 69 69 66
i254005|Íñigo Sainz-Maza||Spain|DM CM|179|23 67 71 36 58 64 63 76 72 90 1 3 2 28|50 56 44 33 44 29 49 70 71 70 61 67 70 70
i74698|Zabiri|Yassir|Morocco|ST|179|24 66 72 66 53 69 26 48 70 52 -1 3 3 21|64 45 68 74 58 68 70 64 51 64 39 23 23 29
i80659|Sergio Martínez||Spain|DM CM|179|27 64 59 43 57 58 63 70 58 70 1 3 2 19|62 53 50 49 40 37 51 70 71 59 60 61 66 67
i80005|Laro Gómez||Spain|GK|189|12 60 27 59 56 61 26 62 27 24 1 2 1 19|12 11 10 15 9 7 10 43 45 57 28 8 11 25 56 59 61 62 56
i75378|Aitor Crespo||Spain|CB|186|14 60 64 38 50 57 60 64 62 65 1 3 2 20|64 40 37 39 48 31 49 68 65 52 56 57 62 58
i75632|Diego Díaz||Spain|AM CM|179|18 59 59 55 58 60 39 39 58 34 1 3 3 21|34 49 59 53 55 54 53 34 42 62 58 41 37 41`,
RSO: `i227127|Álex Remiro||Spain|GK|189|1 81 44 78 80 82 45 79 44 42 1 4 1 31|13 12 17 24 11 13 14 69 73 70 29 20 17 34 81 78 82 79 80
i241811|Sergio Gómez||Spain|LB LM CM|179|3 78 79 75 79 81 71 67 81 82 -1 3 4 25|47 81 76 78 75 73 80 66 58 82 76 75 76 72
i277225|Jon Martín||Spain|CB|186|4 78 68 31 57 67 78 77 65 69 1 3 2 20|80 27 24 36 27 21 25 84 80 56 69 79 77 76
i233738|Zubeldia||Spain|CB|186|5 77 72 63 73 71 77 81 69 76 1 3 2 29|72 65 65 51 60 62 73 83 81 73 75 80 76 85
i259848|Aramburu|Jon Mikel|Venezuela|RB|179|2 77 76 55 71 71 77 75 78 80 1 3 2 24|70 70 55 60 63 45 65 78 68 67 71 76 82 83
i234060|Herrera|Yangel|Venezuela|CM DM|179|10 78 68 75 75 77 78 80 67 76 1 3 3 28|80 67 56 60 79 74 74 86 81 71 78 78 78 81
i234153|Carlos Soler||Spain|CM AM DM|179|6 79 70 76 80 78 71 70 72 73 1 4 3 29|56 80 76 84 75 75 81 71 70 75 80 74 74 65
i74091|Gorrotxa||Spain|DM CM|179|15 78 70 60 70 72 75 80 68 90 1 3 2 23|62 60 58 44 62 58 59 76 78 68 73 77 78 75
i224411|Guedes||Portugal|LW RM ST LM|179|7 80 81 82 77 78 37 68 84 71 1 4 4 29|70 79 70 74 82 80 75 73 67 81 68 50 34 64
i230142|Oyarzabal||Spain|ST|179|9 84 71 86 81 84 45 74 73 79 -1 3 3 29|76 78 76 92 85 86 81 82 73 77 77 32 47 68
i237681|Kubo|Takefusa|Japan|RM RW|179|11 80 85 75 76 83 43 65 87 74 -1 4 4 25|49 78 74 63 76 76 77 70 60 86 70 28 51 66
i265520|Unai Marrero||Spain|GK|189|13 74 32 74 65 74 31 72 32 24 1 3 1 24|10 10 10 15 9 5 12 56 59 31 17 9 10 16 73 74 74 72 65
i246672|Barrenetxea||Spain|LW LM RM RW|179|8 79 84 75 74 81 36 72 85 74 1 4 3 24|65 75 74 59 74 74 72 81 72 85 66 38 30 68
i258775|Sučić|Luka|Croatia|CM AM ST|179|16 76 77 74 75 77 68 72 79 71 -1 3 4 23|62 70 70 77 76 69 77 78 72 76 72 73 70 70
i262510|Turrientes||Spain|DM CM|179|17 76 65 67 74 76 73 71 66 78 1 3 2 24|59 66 71 56 68 67 69 67 65 73 76 75 75 78
i269186|Óskarsson|Orri|Iceland|ST|179|19 74 74 75 63 70 31 73 73 69 1 3 2 22|74 52 54 70 70 76 60 84 76 66 58 26 25 69
i255854|Pacheco||Spain|CB LB|186|21 74 49 23 52 55 75 71 48 65 -1 3 2 25|75 25 24 36 16 18 31 73 73 39 64 73 76 71
i272455|Pablo Marín||Spain|CM DM LM AM|179|23 73 70 69 72 74 64 61 73 65 1 3 3 23|53 70 55 65 71 70 69 65 59 75 72 70 72 59
i246748|Aihen Muñoz||Spain|LB|179|24 73 73 56 68 72 71 68 76 69 -1 3 3 29|63 70 41 64 58 53 66 74 62 63 68 71 73 78
i234035|Odriozola||Spain|RB|179|27 73 72 55 68 73 71 65 69 64 1 3 3 30|70 73 47 62 59 48 71 72 64 69 70 71 71 66
i264701|Zakharyan|Arsen|Russia|RM CM LM RW|179|12 73 76 71 73 72 53 58 78 66 1 4 3 23|51 72 75 60 75 68 73 63 53 68 75 51 54 60
i74087|Mikel Goti||Spain|AM CM RM|179|14 69 59 66 68 68 51 67 60 70 -1 3 3 24|64 66 53 51 65 68 65 69 68 65 68 48 55 60
i79189|Nguono Ochieng|Job|Kenya|LM RM LW RW|179|18 68 87 67 59 67 26 69 87 72 1 2 3 23|59 60 53 56 65 70 62 81 72 76 53 23 25 54
i262513|Karrikaburu||Spain|ST AM|179|20 67 68 66 52 67 27 66 67 54 1 3 3 23|67 40 38 73 60 68 46 75 74 67 50 20 28 58`,
VAL: `i211348|Dimitrievski|Stole|North Macedonia|GK|189|1 77 35 76 73 76 36 76 35 40 1 2 1 32|14 11 17 21 17 20 17 65 72 44 27 21 19 17 76 76 76 76 73
i211688|Gayà||Spain|LB LM|179|3 77 76 61 74 75 74 71 76 76 -1 3 4 31|58 77 49 60 59 61 80 72 66 78 71 76 76 78
i230786|Pepelu||Spain|CM DM CB|179|4 76 64 70 77 74 73 76 61 82 1 3 3 28|62 74 78 83 74 66 78 72 75 69 78 73 78 74
i230578|Diakhaby|Mouctar|Guinea|CB|186|5 76 59 39 55 59 77 75 63 69 1 3 2 29|79 31 26 49 29 36 34 83 78 56 58 78 78 75
i221342|Maffeo||Argentina|RB|179|2 77 78 58 70 77 74 73 79 73 1 3 3 29|66 76 43 37 60 58 74 77 69 74 68 72 79 81
i266436|Javi Guerra||Spain|CM DM AM|179|8 77 74 73 75 76 74 75 73 74 1 4 3 23|68 68 62 63 74 75 70 79 76 77 77 75 75 73
i225659|Rodríguez|Guido|Argentina|DM CM|179|6 78 42 62 71 69 78 73 41 63 1 4 2 32|74 59 62 53 69 53 64 71 75 48 74 76 79 83
i236657|Ugrinić|Filip|Switzerland|CM DM AM|179|10 75 76 73 75 75 70 85 76 87 1 4 3 27|65 74 70 64 75 70 75 85 87 75 72 71 71 75
i264238|Diego López||Spain|LW RM ST LM|179|11 77 83 74 72 76 37 62 84 75 1 4 3 24|59 74 52 65 70 76 65 74 60 80 68 35 30 47
i243032|Hugo Duro||Spain|ST|179|9 77 73 78 69 74 50 76 74 76 -1 4 3 26|81 66 49 73 74 80 60 89 76 68 66 55 45 73
i224415|Luis Rioja||Spain|RM LM RW LW|179|7 77 81 73 74 76 53 58 79 77 -1 4 3 32|36 76 68 77 76 70 76 56 50 78 71 58 49 55
i241179|Cristian Rivero||Spain|GK|189|13 65 25 62 63 66 27 62 25 23 1 3 1 28|10 14 14 18 18 7 11 50 55 38 30 15 10 24 65 62 66 62 63
i231627|Sadiq|Umar|Nigeria|ST|179|15 76 80 76 62 71 36 75 78 70 1 3 3 29|78 54 49 72 72 76 62 94 88 67 53 28 28 42
i248278|de Haas|Justin|Holland|CB|186|16 76 62 37 46 59 75 81 60 63 -1 3 2 26|74 31 26 43 22 40 29 84 90 48 48 73 77 79
i236276|Danjuma|Arnaut|Holland|LW ST LM|179|17 75 83 75 71 76 44 68 84 65 1 4 4 29|72 74 59 75 74 74 78 84 69 81 68 32 52 65
i265726|César Tárrega||Spain|CB|186|19 75 60 45 60 66 75 80 55 77 1 3 2 24|79 45 48 48 55 31 35 83 84 61 68 74 74 71
i247729|André Almeida||Portugal|AM LM ST CM|179|21 74 68 67 75 76 67 63 69 67 1 3 3 26|46 73 76 58 75 62 75 59 59 76 75 76 69 68
i241463|Dani Raba||Spain|RW ST AM RM|179|23 74 70 72 74 73 44 64 74 56 -1 3 4 30|52 75 70 74 70 73 69 71 71 70 75 47 42 55
i263396|Copete||Spain|CB|186|24 74 54 33 56 60 75 72 55 65 -1 2 2 26|75 36 29 45 22 32 35 76 73 47 65 76 76 75
i254255|Dieng|Aliou|Mali|DM CM|179|27 73 74 55 63 69 70 80 77 80 1 3 2 28|55 49 45 44 65 50 59 80 84 68 68 73 78 68
i203177|Foulquier|Dimitri|France|RB CB DM|179|12 72 72 59 65 66 70 74 69 74 1 3 3 33|67 70 40 49 59 54 65 76 74 64 65 71 72 72
i260082|Jesús Vázquez||Spain|LB LM|179|14 71 76 50 66 67 68 65 78 67 -1 2 2 23|64 68 31 42 54 41 65 75 63 65 70 65 71 63
i86875|Sato|Ryunosuke|Japan|LM RM CM LW|179|18 71 72 62 67 72 38 54 70 58 1 3 3 19|44 68 46 51 59 67 54 52 52 75 67 44 41 55
i224013|Sergi Canós||Spain|LM LW RM|179|20 68 68 68 68 69 58 71 67 63 1 3 3 29|50 69 56 58 72 66 67 68 75 73 64 59 61 70
i74785|Iker Córdoba||Spain|CB|186|22 65 54 40 51 56 65 71 71 74 -1 2 2 20|68 37 39 41 40 35 36 75 68 59 56 63 65 75`,
ALA: `i222464|Sivera||Spain|GK|189|1 77 58 76 77 80 57 76 58 42 1 3 1 30|14 22 12 24 12 15 26 69 63 61 33 24 17 25 77 76 80 76 77
i210455|Jonny||Spain|RB LB CB RM|179|3 76 72 53 72 74 76 69 76 71 1 4 3 32|66 71 54 46 47 48 66 75 65 71 72 80 77 77
i244948|Protesoni|Carlos|Uruguay|DM CM CB|179|4 73 65 49 66 69 72 71 67 68 1 3 2 28|68 60 43 53 58 38 45 72 69 61 68 71 72 80
i267681|Valentini|Nicolás|Argentina|CB|186|5 73 69 35 59 62 75 73 68 72 -1 3 2 25|72 52 34 38 40 28 48 87 73 62 62 76 75 72
i240953|Tenaglia|Nahuel|Argentina|CB RB|186|2 77 69 44 65 74 78 79 68 80 1 3 3 30|73 67 40 40 51 36 45 81 76 71 61 81 77 83
i261987|Antonio Blanco||Spain|DM CM|179|6 78 49 59 74 73 76 68 51 76 1 3 3 26|49 70 65 60 69 54 62 56 60 61 75 84 81 79
i240458|Ander Guevara||Spain|DM CM|179|10 74 41 63 70 71 71 70 50 75 1 3 3 29|54 60 59 51 68 69 61 60 68 65 71 73 75 70
i205192|Denis Suárez||Spain|CM LM DM LW|179|8 74 63 70 77 75 64 57 59 59 1 3 3 32|49 75 69 63 70 69 80 56 58 72 77 66 67 54
i222041|Boyé|Lucas|Argentina|ST AM|179|7 77 69 76 67 78 54 81 68 74 1 2 4 30|79 60 69 74 72 78 65 88 86 73 64 58 56 76
i76768|Ángel Pérez||Spain|RM RB LM RW|179|17 72 88 63 63 72 67 71 87 83 1 3 3 24|66 68 45 48 60 65 64 81 68 76 60 67 68 63
i234826|Toni Martínez||Spain|ST|179|9 78 75 80 62 72 31 79 72 75 1 3 3 29|79 50 57 69 78 81 56 89 83 69 59 23 34 71
i253216|Adrián Rodríguez||Argentina|GK|189|13 68 28 60 50 75 30 62 28 19 1 2 1 25|11 13 11 12 8 8 11 57 66 31 20 14 13 28 75 60 75 62 50
i233113|Aleñá||Spain|LM CM RM LB|179|11 74 67 69 74 74 58 64 66 68 -1 2 4 28|31 75 73 73 72 68 70 53 61 69 73 67 59 68
i270834|Rebbach|Abde|Algeria|LW LM LB|179|15 73 79 71 69 75 55 71 77 74 1 3 3 28|55 74 67 69 70 70 58 75 71 79 66 57 57 67
i264160|Pablo Ibáñez||Spain|CM DM|179|16 73 69 64 70 73 68 67 67 75 1 3 2 27|58 61 58 51 70 65 51 66 62 70 68 74 71 70
i258730|Miguel Rodríguez||Spain|RW RM|179|19 72 81 67 67 73 55 66 78 71 -1 3 3 23|57 66 42 57 66 70 66 71 61 75 65 44 57 72
i278003|Yusi||Morocco|LB LM|179|21 70 79 45 63 69 66 59 80 68 -1 3 2 20|61 69 53 46 42 41 70 66 49 83 54 67 67 71
i81776|Koski|Ville|Finland|CB DM|186|23 68 60 28 48 48 69 69 65 69 1 3 2 24|67 44 30 36 20 24 39 74 73 62 48 64 76 58
i265405|Owono||Equatorial Guinea|GK|189|24 67 24 67 66 66 28 65 24 22 1 3 1 25|10 13 13 14 8 9 14 47 50 37 24 10 13 21 68 67 66 65 66
i79186|Mikel Rodríguez||Spain|CM DM|179|27 67 71 62 67 70 53 64 70 73 1 4 2 24|48 61 67 52 67 59 68 61 64 78 67 58 52 54
i221639|Mariano||Dominican Republic|ST|179|12 67 64 69 60 66 43 62 63 34 1 4 3 33|70 50 63 71 73 66 73 74 71 69 51 42 42 70
i278402|Selu Diallo||Guinea|CM DM AM|179|14 64 77 61 61 68 59 78 71 74 1 3 2 22|32 54 58 50 63 58 59 66 84 75 60 55 67 72
i258041|Hugo Novoa||Spain|RM RB|179|18 64 79 60 59 67 50 54 70 54 1 2 3 23|64 65 38 60 62 58 60 66 55 82 55 49 53 50
i70183|Aitor Mañas||Spain|ST|179|20 64 56 64 47 61 30 57 53 54 -1 3 2 23|70 32 33 61 58 68 39 64 59 55 35 27 26 55
i82833|Xanet Oláiz||Spain|CB LB|186|22 63 63 35 44 48 64 63 65 62 -1 2 2 21|58 40 25 37 35 29 44 65 62 43 42 63 66 66
i267958|Tomás Mendes||Spain|CM DM|179|25 62 62 54 54 63 50 64 64 66 1 4 2 21|41 38 38 35 55 57 38 54 65 56 58 60 59 59`,
ELC: `i207935|Dituro|Matías|Argentina|GK|189|1 76 32 73 78 77 38 74 32 42 1 3 1 39|12 13 17 20 16 12 12 63 72 40 56 21 12 20 75 73 77 74 78
i254860|Valera||Spain|LM LB RM LW|179|3 76 88 67 72 76 66 62 84 79 -1 3 3 24|52 72 62 64 71 68 70 66 52 85 70 70 68 65
i261264|Affengruber|David|Austria|CB|186|4 76 73 43 57 69 76 83 74 89 1 3 2 25|75 30 33 41 42 40 38 87 82 71 70 81 77 76
i206222|Bigas||Spain|CB|186|5 76 57 54 66 65 76 79 60 75 -1 4 2 36|74 67 43 48 57 49 47 80 80 62 68 78 78 80
i229667|Josan||Spain|RM RB RW|179|2 72 77 69 67 72 66 48 77 61 1 3 4 36|62 73 55 64 68 70 65 59 33 76 62 65 69 64
i270109|Martim Neto||Portugal|CM DM AM|179|8 72 76 69 70 75 60 69 76 77 1 3 3 23|49 66 46 47 69 69 57 66 63 77 71 60 64 75
i246809|Marc Aguado||Spain|DM CM|179|6 74 64 54 72 71 69 69 61 79 1 3 2 26|52 64 60 58 57 49 63 63 66 67 72 71 71 66
i244393|Gonzalo Villar||Spain|CM AM DM|179|10 72 53 60 72 73 69 68 50 69 1 3 3 28|49 66 66 53 60 60 69 57 67 77 73 70 71 73
i71013|Cepeda|Lucas|Chile|LW CM AM LM|179|11 71 81 72 64 71 50 75 83 70 -1 2 3 23|56 69 50 47 75 72 64 81 79 78 62 45 50 68
i220715|Ponce|Ezequiel|Argentina|ST|179|9 72 74 71 60 72 37 76 75 71 1 3 3 29|78 59 61 68 67 72 68 91 83 73 50 29 30 62
i269495|Buonanotte|Facundo|Argentina|AM RM CM RW|179|7 74 74 70 73 75 30 45 76 44 -1 3 3 21|50 70 62 55 64 74 72 60 48 78 71 25 30 35
i264116|Iturbe||Spain|GK|189|13 66 52 64 66 69 50 65 52 32 1 3 1 22|12 14 13 20 9 11 14 60 56 51 30 10 11 23 66 64 69 65 66
i259173|Víctor Chust||Spain|CB|186|15 74 69 36 61 62 76 71 67 60 1 5 2 26|70 50 50 35 26 28 40 76 75 50 69 77 78 72
i252590|Fer Niño||Spain|ST AM|179|16 72 74 72 58 69 34 78 80 76 1 3 3 25|71 52 51 65 71 73 54 90 85 71 53 31 31 58
i239671|Tete Morente||Spain|LM LW RM LB|179|17 71 77 67 69 70 45 65 78 70 1 3 3 29|67 70 69 65 68 65 72 76 64 79 68 55 35 57
i269622|Redondo|Federico|Argentina|CM DM|179|19 70 72 61 67 70 66 76 65 79 1 3 2 23|60 61 58 55 64 59 56 73 75 66 69 67 68 74
i231436|Diangana|Grady|Congo DR|AM RM CM RW|179|21 70 81 64 64 71 34 62 86 63 -1 3 4 28|49 58 49 50 66 66 61 70 64 78 60 32 35 55
i269250|Yago Santiago||Spain|LW LM RM RW|179|23 70 86 61 65 71 33 54 84 57 1 3 3 23|45 68 50 54 57 63 57 62 51 76 59 30 26 55
i279200|Buba Sangaré||Spain|RB CB RM|179|24 69 83 44 61 67 66 64 82 68 1 3 2 19|65 61 30 39 42 35 57 77 61 72 62 67 65 61
i260083|John Donald||Spain|CB DM CM|186|27 69 52 54 57 64 70 66 50 57 1 3 2 25|69 45 35 41 57 54 40 67 68 55 61 70 71 71
i268083|Osorio|Abiel|Argentina|ST AM|179|12 68 79 66 53 64 35 81 77 79 1 4 4 24|71 39 40 64 63 64 44 81 81 73 55 28 35 83
i74559|Matia Barzić||Croatia|CB|186|14 68 60 36 47 45 66 77 55 71 1 3 2 22|65 38 29 49 35 30 31 73 79 58 53 65 67 80
i243571|Diaby|Bambo|Senegal|CB|186|18 67 64 35 54 54 63 80 55 52 1 3 2 28|62 56 28 37 25 28 39 79 94 33 54 64 64 78
i74557|Ali Houary||Morocco|AM CM|179|20 65 70 57 62 69 41 54 71 56 1 3 3 21|45 55 49 59 50 59 56 56 54 80 65 29 46 53
i279035|Boayar|Adam|Morocco|ST|179|22 64 71 64 48 64 27 53 68 55 1 3 3 20|68 40 44 70 62 66 45 65 54 65 40 22 25 45`,
OSA: `i224003|Sergio Herrera||Spain|GK|189|1 79 45 79 75 80 47 77 45 42 1 3 1 33|14 20 21 32 14 16 21 66 67 45 21 12 17 25 79 79 80 77 75
i271145|Abel Bretones||Spain|LB LM LW|179|3 76 77 68 71 71 72 80 75 81 -1 3 3 26|66 76 62 67 70 63 78 80 79 70 67 73 75 83
i259066|Boyomo|Enzo|Cameroon|CB|186|4 79 77 38 59 57 78 86 74 80 1 2 2 24|76 51 28 47 32 35 34 91 90 61 63 77 79 80
i243976|Catena||Spain|CB|186|5 77 58 39 61 54 77 78 63 76 1 3 2 31|82 39 31 44 32 38 42 85 78 53 76 77 77 78
i234730|Rosier|Valentin|France|RB RM RW|179|2 78 80 60 72 77 75 76 80 79 1 2 3 30|63 73 45 42 60 58 73 72 73 84 70 78 77 79
i206590|Moi Gómez||Spain|CM DM|179|10 76 59 71 78 77 66 62 67 77 1 5 4 32|60 78 72 59 73 71 80 65 55 71 78 74 66 59
i208137|Lucas Torró||Spain|DM CM|179|16 76 45 64 68 67 75 76 46 77 1 3 2 32|76 52 50 60 70 59 58 76 76 63 75 75 76 77
i258937|Aimar Oroz||Spain|AM CM LM LW|179|8 76 67 73 76 78 65 67 69 78 1 3 3 24|65 73 73 70 72 73 74 70 64 72 75 73 71 59
i247495|Moncayola||Spain|CM DM RM AM|179|6 77 63 70 76 76 73 76 63 78 1 4 3 28|55 73 70 50 72 68 70 70 75 66 77 75 77 75
i211022|Rubén García||Spain|RM RW|179|11 77 73 75 79 77 47 53 77 66 -1 2 4 33|54 82 82 69 78 72 80 59 44 80 76 38 54 60
i188335|Budimir|Ante|Croatia|ST|179|9 82 65 83 63 74 36 81 62 75 -1 4 3 35|92 48 62 91 77 85 52 89 84 56 58 24 35 77
i193314|Aitor Fernández||Spain|GK|189|13 77 58 74 68 80 56 76 58 39 1 2 1 35|20 30 14 24 12 12 34 65 52 55 35 24 13 15 77 74 80 76 68
i220414|Diego Rico||Spain|LB CB|179|15 76 69 57 76 71 75 76 68 69 -1 2 2 33|68 78 76 47 67 43 75 78 79 62 72 77 78 75
i253416|Raúl García||Spain|ST AM|179|7 75 68 76 63 70 29 70 67 63 1 3 3 25|80 40 65 74 75 77 60 83 74 68 62 15 31 67
i258139|Raúl Moro||Spain|LW LM RM RW|179|17 75 84 66 70 78 27 51 83 55 1 3 3 23|31 72 43 47 62 67 73 53 47 84 68 23 26 54
i263883|Dubasin||Spain|RW LW ST RM|179|19 74 78 73 69 73 36 64 88 75 1 4 4 26|68 68 58 68 72 74 61 79 60 78 66 32 33 56
i272433|Herrando||Spain|CB|186|21 74 45 37 57 65 75 73 53 68 -1 3 2 25|77 41 24 43 41 26 27 77 73 51 67 75 75 77
i274355|Iker Muñoz||Spain|DM CM|179|23 73 54 64 66 70 71 70 55 68 1 3 3 23|72 48 42 46 67 64 54 73 70 55 71 72 71 72
i225200|Kike Barja||Spain|LW LM RW RM|179|24 73 74 69 70 73 37 59 76 63 1 3 3 29|59 73 40 58 64 70 69 71 60 73 70 33 35 47
i71598|Osambela||Spain|CB DM CM|186|27 66 62 55 57 64 65 70 64 65 1 3 2 21|67 33 51 44 62 54 32 74 74 53 64 66 64 67
i74426|Yeboah|Rockson|Ghana|CB|186|12 65 73 36 43 52 62 72 73 57 1 3 2 22|62 23 22 36 32 40 29 82 81 60 58 61 64 66
i71277|Arguibide||Spain|RB RM RW|179|14 63 70 49 58 63 59 58 73 64 1 3 3 21|51 61 42 47 42 54 48 63 58 65 55 60 60 51
i80805|Mauro Echegoyen||Spain|DM CM|179|18 63 65 48 55 59 61 63 66 64 -1 3 2 21|55 40 39 34 56 41 38 62 58 56 62 60 64 73`,
RAY: `i227186|Batalla|Augusto|Argentina|GK|189|1 79 43 78 81 81 43 77 43 31 1 3 1 30|16 17 17 23 15 14 13 69 72 37 36 23 18 26 78 78 81 77 81
i203581|Balliu|Iván|Albania|RB LB RM LM|179|3 74 75 52 68 73 70 69 72 78 1 3 3 34|65 71 58 69 59 50 63 72 62 78 68 71 72 73
i197948|Lejeune|Florian|France|CB|186|4 79 53 65 72 66 79 81 50 72 1 3 2 35|81 51 85 43 76 55 57 83 85 52 81 80 80 80
i250858|Ciss|Pathé|Senegal|DM CM CB|179|5 77 63 57 64 65 76 83 64 78 1 3 2 32|80 52 30 40 54 55 40 86 83 60 74 78 77 86
i248165|Rațiu|Andrei|Romania|RB RM RW|179|2 80 94 67 74 81 74 71 93 80 1 3 4 28|75 79 45 64 67 65 75 85 65 85 66 74 75 73
i243558|Óscar Valentín||Spain|DM CM|179|8 77 64 53 68 68 76 76 64 81 1 3 2 32|65 54 41 40 64 42 55 72 71 63 73 77 77 82
i222390|Unai López||Spain|CM DM|179|6 76 67 72 77 77 70 70 67 78 1 3 3 30|51 75 79 54 75 72 75 64 64 80 76 74 73 78
i216447|Álvaro García||Spain|LW LM ST AM|179|10 81 88 77 78 79 51 45 90 75 -1 4 3 33|49 83 50 65 70 81 81 58 34 87 74 64 45 34
i232498|Isi||Spain|AM RM ST CM|179|11 80 80 77 80 82 40 65 81 75 -1 3 3 31|35 82 78 80 81 75 77 63 64 85 78 44 41 55
i243559|De Frutos||Spain|RW ST RM AM|179|9 81 82 81 76 81 47 72 80 80 1 4 4 29|71 77 56 65 77 83 77 80 68 81 70 44 44 70
i248805|Sergio Camello||Spain|ST AM|179|7 74 76 74 68 75 38 62 76 71 1 4 4 25|75 55 58 63 74 75 70 77 58 76 64 35 36 55
i236033|Dani Cárdenas||Spain|GK|189|13 74 45 72 71 74 44 73 45 26 1 3 1 29|12 10 13 17 5 5 11 57 52 55 49 6 13 21 72 72 74 73 71
i236492|Pedro Díaz||Spain|CM DM AM|179|15 75 65 75 75 74 69 73 66 79 1 4 3 28|60 70 78 68 79 72 78 72 71 79 74 69 73 71
i236355|Luiz Felipe||Italy|CB|186|16 75 69 29 61 67 75 73 67 52 1 4 3 29|74 53 35 44 26 22 31 82 80 61 68 75 75 80
i245426|Kumbulla|Marash|Albania|CB|186|17 75 54 35 55 58 77 74 53 63 1 3 2 26|78 47 26 30 31 26 35 80 77 52 61 77 77 80
i276895|Alemão||Brazil|ST|179|19 74 72 74 63 71 29 84 67 77 1 5 3 28|78 60 58 63 72 73 64 89 87 70 57 25 30 83
i271373|Fran Pérez||Spain|RW LW RM LM|179|21 74 78 71 69 74 42 56 78 66 1 3 4 23|30 70 62 66 68 74 66 56 55 78 65 48 41 48
i245131|Tsitaishvili|Giorgi|Georgia|LM LB LW|179|23 74 85 63 68 77 36 50 90 80 -1 4 4 25|54 68 45 54 65 64 59 59 32 90 67 34 36 55
i210315|Raúl De Tomás||Spain|ST|179|24 72 66 74 71 71 39 70 62 62 1 4 4 31|77 66 76 80 74 72 73 80 71 70 70 35 35 77
i251756|Nteka|Randy|Angola|ST AM CM|179|27 70 70 70 65 67 54 84 65 77 -1 3 3 28|72 56 51 73 69 68 57 85 88 76 65 63 55 83
i73316|Vertrouwd|Jozhua|Holland|CB LB LM|186|12 68 74 45 60 63 67 72 75 67 -1 3 2 22|68 59 41 56 43 41 58 79 73 66 59 68 67 73
i245632|Miguel Morro||Spain|GK|189|14 65 47 66 62 68 47 61 47 29 -1 2 1 25|14 10 12 13 11 10 11 59 58 31 28 10 11 27 64 66 68 61 62
i272486|Diego Méndez||Spain|DM CM|179|18 64 61 50 53 60 65 60 54 39 1 3 2 23|60 38 27 34 45 50 28 65 68 53 60 65 66 65
i74178|Pelayo Fernández||Spain|CB|186|20 64 43 44 56 50 64 71 51 73 1 3 2 23|61 52 39 36 35 50 36 68 72 34 60 65 65 68
i261339|Etienne Eto’o||Cameroon|ST AM|179|22 63 69 63 58 62 24 59 73 63 1 3 3 24|63 56 65 65 63 63 65 70 59 68 50 22 25 50
i79474|Samu Becerra||Spain|CM AM RM DM|179|25 61 67 54 61 64 54 54 68 65 1 2 2 20|37 62 35 40 50 56 57 44 48 65 62 53 58 58`,
SEV: `i211990|Vlachodimos|Odysseas|Greece|GK|189|1 79 43 78 74 80 44 78 43 37 1 3 1 32|13 15 13 18 16 12 17 72 67 61 24 23 14 32 78 78 80 78 74
i260178|Juan Iglesias||Spain|RB LB RM RW|179|3 76 83 39 62 68 73 72 81 86 1 4 3 28|70 68 40 42 33 36 58 79 67 66 51 71 80 66
i262237|Sangante|Arouna|Senegal|CB RB|186|5 74 53 34 60 59 74 77 52 70 1 3 2 24|75 59 31 39 32 27 39 79 81 53 60 72 77 74
i260813|Kochorashvili|Giorgi|Georgia|CM DM AM CB|179|10 74 71 71 72 75 68 77 70 84 1 3 2 27|62 62 75 70 75 68 64 74 74 77 75 71 68 75
i264172|Carmona||Spain|RB CB LB|179|2 77 85 66 70 71 74 77 84 82 1 3 3 24|66 71 59 50 64 67 73 81 72 76 67 77 75 82
i271755|Kike Salas||Spain|CB LB DM|186|4 76 67 51 62 62 76 77 66 73 -1 3 2 24|79 60 29 38 36 50 45 84 78 54 64 76 76 78
i246683|Agoumé|Lucien|France|DM CM AM|179|6 76 71 62 71 74 74 79 75 76 1 3 3 24|68 63 42 51 60 59 60 81 80 70 74 75 75 78
i238050|Ejuke|Chidera|Nigeria|LW LM RM RW|179|11 76 89 68 69 83 40 62 89 71 1 2 5 28|37 70 64 62 67 67 70 65 60 92 65 41 48 57
i69967|Isaac Romero||Spain|ST AM|179|7 74 82 72 68 73 26 75 79 76 -1 3 3 26|74 68 50 65 71 73 70 85 74 73 66 22 20 74
i238581|Vargas|Rubén|Switzerland|LW AM RW LM|179|8 78 87 72 73 80 56 67 88 79 1 4 4 28|66 75 73 68 75 70 68 79 64 91 69 53 55 54
i243034|Alfon||Spain|LW LM AM ST|179|9 75 76 73 71 77 38 66 77 72 1 3 3 27|58 72 55 65 75 73 64 72 63 78 66 43 31 64
i278394|Fran González||Spain|GK|189|13 65 16 63 61 66 17 65 16 25 1 3 1 21|13 11 12 14 8 9 12 53 66 33 19 11 14 20 64 63 66 65 61
i246113|Adrià Pedrosa||Spain|LB LM LW|179|15 74 86 61 69 74 66 72 88 86 -1 3 3 28|59 73 54 45 58 61 74 76 62 83 64 67 68 78
i229649|Suazo|Gabriel|Chile|LB LM LW|179|16 74 74 59 70 71 70 75 76 80 -1 2 3 29|51 73 67 59 50 60 55 72 72 71 66 72 73 78
i270301|Peque||Spain|AM LM ST CM|179|17 74 76 72 71 75 41 51 77 68 1 4 3 23|55 72 63 75 69 73 69 59 43 77 66 27 48 49
i78367|Oso||Spain|LB LM LW|179|19 73 78 66 70 71 67 63 79 72 -1 2 2 23|57 74 65 45 62 67 67 69 55 70 64 69 70 70
i238126|Guridi||Spain|CM AM ST DM|179|21 73 54 70 71 74 68 61 55 60 -1 3 3 31|65 65 55 66 70 69 65 63 57 68 73 68 73 70
i234426|Marcão||Brazil|CB|186|23 73 54 36 57 65 72 78 53 67 -1 3 2 30|72 35 34 52 29 31 56 78 81 55 69 70 73 86
i267960|Andrés Castrín||Spain|CB|186|24 73 65 37 50 57 73 75 63 66 1 3 2 23|75 30 36 45 26 38 31 81 78 57 60 73 73 75
i213917|Fábio Cardoso||Portugal|CB|186|27 73 55 32 53 64 73 77 59 66 1 2 2 32|76 35 29 39 25 22 33 83 81 64 67 73 73 77
i257853|Ure|Robbie|Scotland|ST|179|12 71 75 69 55 68 30 75 74 81 1 3 2 22|68 28 55 60 65 72 38 81 79 72 60 21 41 56
i82936|Julio Díaz||Spain|LB LM LW|179|14 68 73 41 61 66 63 59 74 65 -1 2 3 21|52 65 35 34 40 36 54 61 54 66 54 66 64 65
i275520|Manu Bueno||Spain|CM AM DM|179|18 67 59 62 67 68 62 57 65 55 -1 3 3 22|55 63 59 48 64 65 63 61 55 64 68 65 64 63
i80682|Miguel Sierra||Spain|RW LW RM LM|179|20 65 71 62 61 66 30 46 75 51 -1 3 3 22|39 64 49 53 61 62 59 49 46 69 56 26 38 41
i85572|Nico Guillén||Spain|CM DM|179|22 63 67 56 64 64 57 59 68 63 -1 3 3 18|59 63 57 50 57 55 59 64 57 75 64 59 60 57
i279507|Rafa Romero||Spain|GK|189|25 62 33 60 62 65 33 60 33 25 -1 2 1 23|13 14 11 13 9 10 12 42 42 24 18 7 10 20 60 60 65 60 62`,
VIL: `i185122|Gulácsi|Péter|Hungary|GK|189|1 82 42 81 71 81 43 85 42 37 1 2 1 36|23 16 11 24 12 10 18 72 74 41 30 23 16 34 81 81 81 85 71
i270728|Carlos Romero||Spain|LB LM|179|3 80 81 75 77 80 77 74 83 83 -1 4 3 24|59 78 66 50 74 75 76 76 68 76 70 77 82 76
i273906|Renato Veiga||Portugal|CB|186|4 78 78 60 73 72 77 82 76 80 -1 3 2 23|75 68 72 60 70 50 70 88 82 67 75 77 77 83
i276493|Mouriño|Santiago|Uruguay|RB CB|179|5 78 78 41 65 73 79 82 77 78 1 3 2 24|75 62 31 29 35 36 52 88 82 66 68 82 83 84
i237221|Foyth|Juan|Argentina|CB RB|186|2 79 66 47 72 71 80 76 67 66 1 3 3 28|78 73 47 47 42 43 61 84 79 67 69 79 81 80
i241707|Gueye|Pape|Senegal|CM DM|179|6 80 72 73 75 78 78 82 70 83 -1 3 2 27|68 67 55 70 80 67 51 80 82 72 80 80 80 79
i235781|Santi Comesaña||Spain|CM DM|179|10 79 59 72 74 75 77 77 58 81 1 4 3 29|67 60 55 53 75 73 50 72 75 61 81 77 81 77
i264388|Moleiro||Spain|LM AM LW CM|179|8 82 86 76 77 84 51 68 87 79 1 4 4 22|57 72 70 59 75 78 78 75 65 88 74 48 55 60
i208093|Gerard Moreno||Spain|ST RW AM RM|179|11 81 76 82 77 80 48 73 75 74 -1 4 3 34|78 77 62 85 81 83 77 86 76 76 75 50 45 63
i226110|Pépé|Nicolas|Côte d Ivoire|RW ST RM AM|179|9 81 87 80 75 84 37 69 87 74 -1 2 4 31|63 74 79 85 81 79 81 83 76 90 69 33 34 43
i215590|Ayoze||Spain|ST LW AM LM|179|7 80 81 81 78 81 59 66 84 66 1 4 4 33|80 80 60 78 78 83 76 84 60 80 72 49 61 76
i258885|Luiz Júnior||Brazil|GK|189|13 78 29 77 70 78 30 78 29 22 -1 3 1 25|13 13 14 14 5 9 13 64 75 31 26 14 10 24 78 77 78 78 70
i262402|Sergi Cardona||Spain|LB LM|179|15 79 82 56 75 76 75 75 85 81 -1 3 3 27|65 78 54 44 54 50 74 81 71 74 71 77 79 74
i254551|Mikautadze|Georges|Georgia|ST|179|16 79 83 80 74 82 41 74 84 76 1 4 4 25|72 72 73 82 75 82 71 85 73 85 68 31 40 71
i246800|Buchanan|Tajon|Canada|RM RW|179|17 76 90 70 68 77 67 73 91 75 1 3 3 27|68 67 47 55 65 72 65 82 69 77 67 68 66 78
i243923|Costa|Logan|Cape Verde Islands|CB|186|19 76 56 40 59 67 77 77 59 70 1 3 2 25|79 55 31 39 33 38 48 82 79 54 68 75 78 77
i265578|Akhomach|Ilias|Morocco|RW RM|179|21 75 77 71 71 77 32 60 78 63 -1 4 4 22|38 73 65 59 73 71 74 57 53 81 65 26 40 75
i278659|Pau Navarro||Spain|CB RB CM|186|23 74 62 40 62 67 77 66 59 67 1 3 2 21|75 55 28 44 47 34 33 72 63 63 63 77 79 72
i267920|Freeman|Alex|United States|RB CM|179|24 73 82 66 69 71 69 74 83 75 1 3 2 22|70 71 58 54 63 68 62 85 77 76 72 65 71 64
i268414|Kambwala|Willy|France|CB|186|27 72 66 30 56 64 71 71 62 53 1 3 2 22|70 48 22 30 21 25 47 77 78 63 62 69 74 72
i271108|Oluwaseyi|Tani|Canada|ST RM|179|12 71 85 72 56 66 31 69 82 64 1 4 3 26|73 46 48 73 68 73 41 87 73 74 44 23 29 62
i82665|Carlos Macià||Spain|CM DM|179|14 65 65 53 58 65 60 62 64 58 1 3 2 17|63 38 40 39 58 53 42 67 61 55 60 64 61 66
i271757|Rubén Gómez||Spain|GK|189|18 63 29 62 61 61 29 63 29 28 1 3 1 24|10 23 12 12 6 6 11 44 46 60 25 20 11 21 63 62 61 63 61
i75748|Diatta|Alassane|Senegal|DM CM|179|20 62 53 42 54 52 64 61 54 53 -1 3 2 21|70 47 31 46 42 36 35 67 64 63 58 65 66 63`,
MLG: `i235312|Alfonso Herrero||Spain|GK|189|1 75 47 73 70 77 49 73 47 32 1 3 1 32|12 18 13 20 10 11 22 65 66 51 38 22 10 23 73 73 77 73 70
i258684|Salinas||Spain|LB LM LW|179|3 72 76 56 65 69 68 66 75 79 -1 2 2 25|64 70 34 32 58 50 68 70 57 66 63 69 69 73
i240289|Calero||Spain|CB|186|4 75 53 42 66 67 76 70 54 58 1 3 2 30|76 59 38 40 34 37 60 77 74 66 73 76 76 75
i219796|Einar Galilea||Spain|CB|186|5 69 49 33 44 48 68 77 48 64 -1 2 2 32|67 34 36 45 27 25 37 73 81 65 45 69 70 86
i73452|Murillo||Spain|CB RB DM|186|2 72 66 34 56 62 72 78 62 77 1 3 2 25|60 47 31 50 34 26 37 74 80 58 66 73 74 75
i243312|Pablo Martínez||Spain|CM LM DM AM|179|8 76 69 72 76 76 65 72 70 85 1 3 3 28|56 74 75 67 77 69 68 71 71 75 76 67 65 58
i74210|Izan Merino||Spain|DM CM|179|6 70 68 52 64 67 67 76 72 84 1 3 2 20|55 60 42 51 55 48 60 73 74 69 67 70 70 74
i278608|Adrián Niño||Spain|ST LW|179|10 72 81 69 59 75 27 61 83 63 1 3 3 22|65 51 43 56 66 72 60 79 69 80 60 15 33 35
i265812|Dani Lorenzo||Spain|AM CM ST|179|11 72 83 60 68 74 58 59 85 62 1 3 3 23|64 62 60 53 58 65 66 72 53 77 68 62 54 67
i258494|Larrubia||Spain|RW RM|179|9 75 84 67 69 80 38 59 86 87 -1 4 3 24|51 68 65 55 64 72 70 64 47 90 67 30 34 52
i74554|Chupe||Spain|ST|179|7 76 80 76 60 73 24 75 78 70 1 3 2 22|70 49 43 76 68 78 60 83 78 86 55 12 20 70
i271491|Carlos López||Spain|GK|189|13 62 36 60 60 65 36 60 36 23 1 3 1 21|11 10 12 16 7 7 11 43 44 40 34 12 11 20 62 60 65 60 60
i73199|Puga||Spain|RB RM|179|15 71 84 38 59 73 65 65 84 79 1 3 2 25|52 69 34 41 45 34 55 69 57 74 55 67 67 68
i246276|Joaquín Muñoz||Spain|LW LM|179|16 71 88 63 64 73 24 60 88 54 -1 5 3 27|44 65 43 48 62 67 56 67 64 82 60 23 21 55
i276949|Dotor||Spain|AM CM ST DM|179|17 70 51 66 68 71 62 64 52 73 1 3 3 25|56 64 58 50 70 70 62 60 62 64 70 64 63 58
i243604|Juan Cruz||Spain|RM AM LM RW|179|19 70 75 69 69 71 32 48 72 56 -1 3 3 26|42 72 61 63 70 68 75 47 43 77 65 34 28 50
i78193|Rafa Rodríguez||Spain|AM ST CM|179|21 68 73 67 61 67 48 67 73 59 1 3 3 23|47 55 55 53 66 68 55 68 74 65 60 60 46 61
i77346|Rafita||Spain|RB LB RM LM|179|23 68 78 35 58 66 63 61 78 67 1 4 2 21|61 65 31 28 33 34 55 71 56 64 58 65 65 65
i242333|Jauregi||Spain|ST|179|24 68 61 69 52 62 25 74 54 51 1 3 2 30|72 32 52 76 64 70 31 82 89 57 52 13 18 65
i269227|Álex Pastor||Spain|CB|186|27 67 49 27 51 53 66 73 54 66 1 3 2 26|69 24 25 31 16 22 23 76 81 46 71 61 67 61
i74555|Aarón Ochoa||Republic of Ireland|LM AM ST LW|179|12 66 60 61 63 72 40 54 72 51 1 3 3 19|39 60 53 54 58 64 60 52 54 81 60 33 46 57
i255398|Lobete||Spain|LW ST RW LM|179|14 66 75 65 58 67 23 61 78 64 1 4 3 25|64 57 40 68 62 67 54 76 64 73 56 17 13 44
i73450|Dani Sánchez||Spain|LB LM|179|18 65 70 54 59 64 60 63 71 60 -1 3 2 26|55 63 38 45 59 50 58 68 62 65 55 62 62 66
i252943|Ramón Enríquez||Spain|CM DM|179|20 65 56 61 68 67 58 55 57 32 1 3 3 25|54 68 49 56 59 60 68 60 64 62 66 63 66 60
i80217|Ángel Recio||Spain|CB|186|22 65 66 27 46 49 65 70 65 64 1 3 2 23|63 28 24 48 22 25 29 76 78 47 60 64 66 57
i74211|Andrés Céspedes||Spain|GK|189|25 58 28 58 48 57 26 56 28 22 1 2 1 22|13 14 14 15 8 6 10 51 57 25 27 13 13 20 59 58 57 56 48`,
LEV: `i199005|Ryan|Mathew|Australia|GK|189|1 79 52 78 79 80 52 78 52 35 1 4 1 34|12 25 15 26 18 15 28 74 64 55 48 20 21 34 78 78 80 78 79
i252327|Manu Sánchez||Spain|LB|179|3 76 78 45 67 70 72 67 79 78 -1 3 3 26|66 71 34 38 41 42 59 73 57 73 62 74 75 75
i201143|Mandi|Aïssa|Algeria|CB RB|186|4 79 55 46 71 68 80 75 56 63 1 3 2 34|78 69 49 35 49 41 67 80 78 65 75 79 82 79
i245290|Dela||Spain|CB RB|186|5 74 68 63 70 64 74 76 67 76 1 3 2 27|74 66 70 74 75 52 56 81 76 62 74 74 75 75
i214622|Toljan|Jeremy|Germany|RB RM|179|2 74 84 53 69 71 67 71 84 78 1 5 3 32|49 76 33 39 42 56 68 71 70 70 65 69 73 65
i264095|Hugo Sotelo||Spain|CM DM|179|10 74 67 66 76 73 68 66 69 70 1 3 3 22|58 70 75 58 68 67 74 68 65 64 76 70 71 63
i262500|Olasagasti||Spain|CM DM LM AM|179|8 74 59 65 74 71 70 73 63 83 -1 3 2 26|62 69 65 59 64 65 74 69 68 64 76 72 72 76
i242279|Oriol Rey||Spain|CM DM CB|179|16 73 54 61 72 72 70 74 54 85 -1 3 2 28|58 63 62 63 65 58 62 66 72 77 73 73 75 66
i241591|Brugui||Spain|ST LM RM LW|179|11 74 86 70 64 75 43 69 88 82 -1 3 3 29|74 62 68 69 64 75 62 83 61 89 57 40 48 67
i264173|Iván Romero||Spain|ST LM LW AM|179|9 75 84 73 65 78 44 68 84 79 1 3 3 25|67 63 48 65 66 77 62 78 62 82 60 30 51 67
i274209|Carlos Álvarez||Spain|RM AM RW CM|179|6 77 76 73 75 81 40 58 77 72 -1 3 3 23|45 68 72 63 76 72 70 63 58 84 74 44 37 41
i271532|Pablo Campos||Spain|GK|189|13 69 24 67 65 73 26 66 24 29 1 4 1 24|13 14 11 11 8 7 14 57 67 30 26 15 12 27 70 67 73 66 65
i271414|Etta Eyong|Karl Edouard|Cameroon|ST|179|7 75 77 74 61 70 45 76 77 71 1 3 3 22|78 52 51 65 71 76 60 90 80 66 58 41 44 71
i275205|Fernández|Thiago|Argentina|LM LW|179|15 74 83 67 68 78 52 55 87 68 1 2 3 22|45 67 67 63 65 68 70 61 49 89 65 48 56 53
i267973|Bardeli|Enzo|France|CM AM LM LW|179|17 73 69 67 72 76 54 53 77 91 1 3 3 25|49 65 65 61 69 66 62 54 40 77 70 64 48 36
i246011|Víctor García||Spain|RM RB|179|19 72 77 68 69 71 58 66 78 77 1 3 3 28|68 75 49 62 66 70 60 76 62 72 67 59 61 58
i277684|Dani Requena||Spain|CM AM DM|179|21 70 67 62 69 74 59 70 63 70 1 3 3 22|56 65 49 57 65 63 67 70 74 77 68 57 64 60
i82834|Kareem Tunde||Spain|RM LM RW|179|23 69 82 61 62 69 51 67 83 69 -1 2 3 21|42 66 36 50 60 60 58 67 70 76 54 54 57 56
i72563|Paco Cortés||Spain|LW LM|179|24 68 76 60 62 73 31 44 78 64 1 3 4 19|39 64 45 59 57 61 66 46 35 75 53 27 37 40
i76756|Abed|Tay|Israel|RW RM|179|27 67 78 60 61 71 44 57 76 62 -1 3 3 22|53 60 54 55 62 62 61 63 54 75 57 39 48 56
i277639|Xavi Grande||Spain|RB RM RW|179|12 67 73 42 63 64 64 59 70 65 1 3 2 21|59 67 45 49 35 40 64 62 54 69 64 62 68 65
i80679|Nacho Pérez||Spain|RB|179|14 67 78 37 59 62 62 57 77 68 1 3 2 18|41 70 34 38 29 38 59 52 48 71 51 63 66 66
i71388|Cabello||Spain|CB LB|186|18 67 68 39 56 54 68 69 67 71 -1 3 2 22|66 53 39 48 35 37 45 71 68 63 57 64 72 66
i79769|Dani Martín||Spain|GK|189|20 62 32 59 54 64 33 59 32 42 1 3 1 20|11 10 10 13 5 6 10 46 49 50 32 9 10 23 64 59 64 59 54
i80678|Krug|Martín Wilhelm|Panama|CB|186|22 62 54 30 46 50 60 68 52 53 1 3 2 20|67 37 26 45 33 26 24 71 75 40 56 55 60 67
i79271|Ndukwe|Ifeanyi|Austria|CB|186|25 61 68 24 48 59 59 66 65 50 1 4 2 18|65 38 25 34 24 19 27 76 76 56 60 58 61 56`,
GET: `i223952|David Soria||Spain|GK|189|1 80 46 79 74 80 41 79 46 43 1 3 1 33|23 15 11 23 18 19 23 74 76 48 33 21 13 26 82 79 80 79 74
i260404|Romero|Zaid|Argentina|CB LB|186|3 77 74 30 53 62 77 87 77 89 -1 3 2 26|79 48 33 41 23 27 35 87 91 67 63 77 77 74
i273850|Boselli|Sebastián|Uruguay|CB RB DM|186|4 74 74 52 63 66 73 78 70 79 1 3 2 22|74 59 56 51 57 46 43 82 77 69 64 71 73 76
i245628|Abqar|Abdelkabir|Morocco|CB|186|5 74 53 31 53 59 74 76 52 65 1 3 2 27|77 35 31 38 28 27 33 80 79 40 65 74 74 83
i217940|Djené|Dakonam|Togo|CB RB DM CM|186|2 77 64 43 67 68 77 77 66 74 1 4 2 34|73 60 48 41 49 29 51 80 76 66 72 80 77 82
i73374|Uche|Christantus|Nigeria|ST AM CM DM|179|7 75 67 74 68 72 61 78 67 65 1 3 3 23|79 51 49 59 72 74 68 87 84 64 72 60 62 76
i234078|Mangala|Orel|Belgium|DM CM|179|6 75 58 57 70 77 71 72 59 68 1 3 3 28|51 61 50 42 68 51 65 65 73 72 74 75 73 78
i274555|Mario Martín||Spain|CM DM AM ST|179|10 74 66 63 70 73 71 78 64 86 1 3 3 22|76 60 48 45 65 66 62 79 70 70 74 71 75 87
i264325|Satriano|Martín|Uruguay|ST LW LM|179|8 77 74 76 66 74 45 79 69 75 1 3 3 25|79 63 53 69 73 78 58 86 81 72 60 37 45 76
i228635|Borja Mayoral||Spain|ST|179|9 76 62 77 70 75 39 64 58 60 1 4 3 29|80 64 69 84 75 77 72 77 70 69 67 37 29 52
i226157|Javi Muñoz||Spain|CM AM RM RW|179|11 74 66 65 73 73 70 75 67 80 1 4 3 31|46 68 52 48 68 65 73 65 74 69 75 76 73 75
i73373|Letáček|Jiří|Czech Republic|GK|189|13 69 42 68 65 71 37 69 42 39 1 2 1 27|16 17 13 24 13 14 16 71 81 45 28 12 14 24 70 68 71 69 65
i214026|Mojica|Johan|Colombia|LB LM|179|15 76 86 65 74 74 70 72 86 71 -1 2 3 34|62 81 68 60 61 62 79 79 69 75 76 71 73 78
i223197|Ünal|Enes|Turkey|ST|179|16 75 53 78 68 74 40 68 53 41 1 4 3 29|77 58 80 79 76 78 73 79 77 63 60 29 43 76
i259521|Terrats||Spain|RM CM AM RW|179|17 74 64 69 75 75 69 68 65 68 -1 3 3 25|65 74 65 55 69 69 74 70 66 74 77 70 71 72
i189860|Kiko Femenía||Spain|RB RM DM RW|179|19 74 67 58 69 69 74 66 67 72 1 3 3 35|61 72 55 57 61 57 59 68 61 70 61 76 76 71
i237626|Neyou|Yvan|Cameroon|CM DM|179|21 73 62 63 71 76 73 72 56 76 1 3 2 29|66 67 45 67 60 63 60 67 66 75 72 74 74 83
i275468|Andrés García||Spain|RB RM|179|23 73 75 64 69 73 71 64 74 65 1 4 3 23|64 73 50 58 65 62 70 73 63 74 64 73 73 63
i275986|Álex Sancris||Spain|RM LM RW LW|179|24 73 78 69 70 69 29 61 77 76 1 5 3 29|42 72 68 54 71 70 69 62 62 72 67 25 26 41
i278013|Sazonov|Saba|Georgia|CB|186|27 73 51 40 58 60 73 68 39 38 1 3 2 24|75 61 31 55 30 31 38 73 78 59 60 71 75 80
i256341|Francho Serrano||Spain|CM RM RB AM|179|12 72 87 59 70 72 69 79 91 91 1 4 2 24|47 70 50 50 60 56 73 76 74 82 68 71 75 78
i197891|Juanmi||Spain|ST LM LW|179|14 71 70 71 67 73 33 58 71 63 1 3 3 33|77 72 60 64 71 70 65 75 54 75 62 26 32 57
i79393|Davinchi||Spain|LB LM|179|18 69 76 49 58 67 64 64 78 68 -1 2 2 18|52 64 55 52 52 41 56 68 61 71 54 64 69 67
i240859|Berrocal||Spain|CB|186|20 69 58 38 50 53 70 74 52 73 1 2 2 27|67 35 35 49 37 29 32 72 78 61 58 70 71 68
i80684|Valou|Jean Ives|Côte d Ivoire|CB LB|186|22 66 62 31 54 57 66 70 63 64 -1 3 2 20|63 54 27 34 31 20 52 73 74 49 56 67 67 65
i277825|Jorge Benito||Spain|GK|189|25 58 33 58 59 58 31 55 33 22 1 3 1 20|13 15 12 13 6 9 12 52 55 38 26 7 13 24 61 58 58 55 59`,
JUV: `i235840|Di Gregorio|Michele|Italy|GK|189|1 80 55 80 78 84 56 79 55 36 1 3 1 29|11 13 14 17 18 9 17 69 68 55 50 15 16 26 81 80 84 79 78
i258966|Cambiaso|Andrea|Italy|LB RB LM RM|179|3 80 80 72 78 80 74 72 80 83 -1 4 3 26|54 80 62 62 78 68 80 72 68 78 75 76 78 68
i239580|Bremer||Brazil|CB|186|4 86 85 52 59 68 87 85 84 73 1 2 2 29|86 52 46 55 55 43 48 95 89 65 67 86 88 86
i224490|Çelik|Zeki|Turkey|RB CB RM|179|5 79 74 59 72 73 76 77 70 84 1 3 3 29|70 72 50 51 62 57 72 76 73 71 69 76 79 78
i255654|Kalulu|Pierre|France|CB RB|186|2 81 79 53 68 72 83 79 74 87 1 3 2 26|75 70 45 50 59 43 65 82 74 73 65 80 86 80
i222077|Locatelli|Manuel|Italy|DM CM|179|8 84 56 70 81 75 81 76 54 90 1 4 3 28|64 73 66 78 82 60 71 66 67 61 87 82 84 82
i247246|Thuram|Khéphren|France|CM DM|179|6 81 79 74 78 79 81 85 78 87 1 4 3 25|76 72 56 60 76 74 72 89 83 70 81 81 84 84
i277954|Yıldız|Kenan|Turkey|AM LM ST LW|179|10 84 85 81 79 85 59 70 85 81 1 5 4 21|72 76 70 76 84 80 84 84 71 83 74 58 60 50
i240690|González|Nico|Argentina|LM RM AM LW|179|15 79 85 76 74 79 54 67 85 76 -1 2 4 28|80 75 54 83 73 75 75 83 58 82 69 50 57 76
i238744|McKennie|Weston|United States|CM AM RM RW|179|11 80 78 74 79 79 79 81 79 87 1 4 3 28|86 78 63 61 78 70 77 92 77 73 81 76 80 82
i261050|Francisco Conceição||Portugal|AM RM ST RW|179|9 80 88 72 76 86 44 55 88 79 -1 2 4 23|40 77 68 69 78 68 84 58 45 94 71 42 48 50
i240091|Vicario|Guglielmo|Italy|GK|189|13 80 50 77 77 82 48 79 50 38 1 4 1 29|11 11 10 13 5 6 14 65 60 56 54 15 11 29 79 77 82 79 77
i243630|David|Jonathan|Canada|ST|179|7 80 79 79 71 79 38 73 80 79 1 5 3 26|77 67 58 86 76 80 59 86 73 77 69 33 38 61
i266872|Gatti|Federico|Italy|CB|186|16 79 77 42 56 67 80 82 77 73 1 3 2 28|79 58 46 52 40 30 48 91 85 57 67 80 81 84
i240679|Koopmeiners|Teun|Holland|AM DM CB CM|179|17 78 66 74 82 77 74 71 66 75 -1 2 3 28|64 80 80 82 84 66 74 71 69 63 85 74 76 72
i236499|Douglas Luiz||Brazil|DM CM|179|19 78 62 75 81 79 75 68 64 68 1 2 3 28|62 81 80 81 82 70 80 68 65 74 81 76 78 77
i224422|Boga|Jérémie|Côte d Ivoire|AM ST|179|21 78 85 72 73 84 48 68 85 75 1 3 4 29|59 72 69 58 77 68 80 77 69 89 69 41 64 56
i239763|Zhegrova|Edon|Kosovo|RM RW|179|23 78 82 67 75 84 34 58 89 55 -1 2 4 27|36 76 74 51 75 60 82 65 61 90 65 20 42 54
i231512|Kelly|Lloyd|England|CB|186|24 77 76 48 67 70 77 78 77 73 -1 3 2 27|74 62 45 50 50 40 50 88 81 59 72 74 79 76
i237679|Kolo Muani|Randal|France|ST RM AM RW|179|27 77 88 77 68 77 38 63 88 68 1 4 3 27|75 64 62 70 72 77 70 86 69 77 62 38 33 36
i198009|Perin|Mattia|Italy|GK|189|12 76 57 76 71 76 57 77 57 30 1 3 1 33|12 11 13 21 17 11 15 62 52 53 31 19 12 25 75 76 76 77 71
i231207|Lucumí|Jhon|Colombia|CB|186|14 76 74 39 64 61 76 82 74 78 -1 3 2 28|76 61 31 36 50 24 53 91 87 49 71 76 78 72
i205175|Milik|Arkadiusz|Poland|ST|179|18 76 51 80 71 72 39 63 51 32 -1 3 3 32|82 63 81 79 76 80 76 80 75 60 64 36 34 67
i268802|Miretti|Fabio|Italy|CM AM|179|20 75 73 64 76 79 68 66 73 69 1 4 3 23|49 74 69 65 68 60 74 64 61 78 75 69 72 76
i251870|Cabal|Juan David|Colombia|LB CB DM|179|22 74 70 43 67 68 74 65 69 56 -1 3 3 25|74 70 40 45 45 38 65 77 67 65 71 72 78 70
i211320|Rugani|Daniele|Italy|CB|186|25 74 31 40 54 59 77 65 32 35 1 3 2 32|76 40 25 36 39 33 45 73 78 47 65 78 78 70`,
NAP: `i225116|Meret|Alex|Italy|GK|189|1 81 41 76 75 85 44 82 41 29 -1 3 1 29|19 15 21 21 17 17 20 66 65 46 25 22 22 22 78 76 85 82 75
i202884|Spinazzola|Leonardo|Italy|LB LM|179|3 80 84 68 76 79 76 67 84 70 1 4 4 33|68 82 52 59 72 64 73 78 63 77 72 77 78 71
i244263|Rrahmani|Amir|Kosovo|CB|186|4 83 75 51 61 64 84 80 69 73 1 4 2 32|83 52 41 38 66 44 52 87 83 51 68 86 82 81
i243241|Buongiorno|Alessandro|Italy|CB|186|5 81 75 47 67 65 83 82 74 81 -1 3 2 27|81 63 43 50 47 39 57 89 82 60 70 81 83 83
i217870|Di Lorenzo|Giovanni|Italy|RB CB RM|179|2 82 83 71 73 72 79 80 83 89 1 4 3 33|74 75 66 60 68 72 67 85 75 75 72 76 82 79
i237238|McTominay|Scott|Scotland|CM AM DM|179|8 86 80 83 77 82 80 86 81 92 1 3 3 29|79 66 60 62 83 84 69 90 83 70 82 84 81 84
i216435|Lobotka|Stanislav|Slovakia|CM DM|179|6 83 68 69 81 82 75 62 68 86 1 4 3 31|45 75 55 56 77 68 75 54 46 78 85 80 79 76
i236632|David Neres||Brazil|LW LM|179|10 81 86 76 75 85 46 53 87 62 -1 3 5 29|45 74 52 69 75 76 79 62 47 92 69 48 45 53
i192985|De Bruyne|Kevin|Belgium|AM CM|179|11 85 59 82 89 84 66 67 58 61 1 5 4 35|59 89 83 83 85 78 93 66 67 67 88 69 69 73
i216409|Politano|Matteo|Italy|RW RM|179|9 80 79 77 78 84 56 52 79 77 -1 4 4 33|50 81 77 70 80 76 79 55 33 89 76 63 48 66
i259399|Højlund|Rasmus|Denmark|ST|179|7 78 83 78 65 73 42 79 80 74 -1 3 3 23|75 60 51 74 70 80 64 87 79 67 61 35 44 82
i224836|Milinković-Savić|Vanja|Serbia|GK|189|13 80 41 80 80 80 43 81 41 33 1 3 1 29|12 18 40 24 20 20 40 67 73 38 30 21 15 34 79 80 80 81 80
i227236|Zambo Anguissa|André-Franck|Cameroon|CM AM|179|15 82 72 77 76 81 79 81 71 76 1 3 3 30|78 64 56 60 79 78 62 86 81 74 80 80 80 85
i239380|Lang|Noa|Holland|LM LW|179|16 79 80 77 73 84 50 68 84 78 1 3 5 27|49 69 57 73 76 80 75 68 60 87 68 57 51 74
i262394|Beukema|Sam|Holland|CB|186|17 78 41 55 64 65 80 77 33 76 1 3 2 27|82 50 50 49 61 50 55 74 76 52 74 81 79 80
i240716|Olivera|Mathías|Uruguay|LB CB LM|179|19 77 73 51 69 72 77 70 73 71 -1 3 3 28|68 75 41 42 48 50 67 74 66 67 69 80 78 80
i242578|Badiashile|Benoît|France|CB|186|21 76 59 45 64 62 76 74 51 54 -1 2 2 25|75 45 45 45 40 40 60 71 83 47 72 76 77 76
i277244|Rafa Marín||Spain|CB|186|23 76 70 28 63 63 77 76 64 69 1 3 2 24|71 47 40 48 22 25 33 80 80 64 67 77 79 75
i245992|Gilmour|Billy|Scotland|CM DM|179|24 75 55 59 76 77 71 52 55 68 1 3 3 25|60 70 59 66 62 55 69 51 36 75 77 72 74 73
i268474|Lucca|Lorenzo|Italy|ST|179|27 75 61 77 59 65 34 75 54 66 1 3 2 25|81 56 60 70 68 79 56 83 80 35 55 30 31 70
i268683|Folorunsho|Michael|Italy|CM ST AM|179|12 74 76 74 70 72 70 82 74 79 1 4 3 28|74 63 68 65 76 70 65 88 85 68 72 71 72 78
i79270|Alisson Santos||Brazil|AM ST|179|14 74 83 67 70 78 39 52 83 60 1 4 4 23|47 72 63 66 66 66 72 60 48 87 64 40 40 52
i244472|Cajuste|Jens-Lys|Sweden|DM CM|179|18 73 64 63 68 73 71 75 64 75 1 4 3 27|66 58 44 45 64 60 64 75 76 70 73 72 70 74
i245741|Lindstrøm|Jesper|Denmark|RM RW|179|20 73 77 68 69 75 43 59 79 66 1 3 3 26|44 72 70 52 69 69 70 58 51 75 67 40 44 71
i268511|Cheddira|Walid|Morocco|ST|179|22 72 75 72 65 68 41 73 76 71 1 4 3 28|67 66 47 74 69 72 49 83 79 68 62 29 41 59
i220532|Contini|Nikita|Italy|GK|189|25 67 47 66 61 69 48 64 47 21 1 2 1 30|19 17 18 26 20 15 18 61 58 39 21 19 14 20 68 66 69 64 61`,
PAR: `i271385|Corvi|Edoardo|Italy|GK|189|1 69 25 66 66 69 25 67 25 24 1 1 1 25|11 13 18 12 9 8 13 50 54 38 41 6 17 28 69 66 69 67 66
i258714|Valeri|Emanuele|Italy|LB LM|179|3 75 77 70 73 74 71 67 76 82 -1 2 3 27|56 78 74 56 73 68 74 68 58 68 72 70 72 69
i259150|Ndiaye|Abdoulaye|Senegal|CB|186|4 74 61 36 51 54 74 72 52 57 -1 2 2 24|75 28 18 46 33 29 46 77 78 39 53 72 76 75
i258708|Balogh|Botond|Hungary|CB|186|5 70 53 33 50 51 72 70 49 70 1 3 2 24|73 34 19 41 32 28 34 73 72 47 62 69 74 63
i252442|Delprato|Enrico|Italy|CB RB|186|2 75 79 54 65 70 76 74 75 89 1 3 2 26|74 70 45 51 54 49 63 79 65 59 67 74 78 78
i252794|Adrián Bernabé||Spain|CM AM|179|8 76 74 70 75 79 70 57 79 82 -1 3 3 25|46 67 74 64 73 69 75 54 39 85 76 72 75 70
i261539|Keita|Mandela|Belgium|DM CM|179|6 75 75 62 65 77 73 75 76 84 1 3 3 24|65 52 50 61 75 52 55 78 71 78 71 78 78 74
i253162|Nicolussi Caviglia|Hans|Italy|DM CM|179|10 75 59 68 77 75 69 67 62 71 1 4 3 26|59 65 80 60 74 62 75 66 66 65 79 70 71 67
i255529|Touré|El Bilal|Mali|LM ST LW|179|11 72 81 71 63 73 23 70 80 71 1 3 3 24|74 57 50 71 68 73 54 85 72 77 63 17 14 60
i275401|Frigan|Matija|Croatia|ST|179|9 73 78 73 60 72 37 70 77 61 -1 4 2 23|69 62 53 75 71 75 61 80 73 72 63 24 38 72
i236706|Almqvist|Pontus|Sweden|RW RM|179|7 71 75 67 62 74 38 44 83 47 -1 4 4 27|62 61 39 49 59 72 72 63 38 81 63 39 35 48
i278335|Daffara|Giovanni|Italy|GK|189|13 67 33 67 66 67 29 66 33 23 1 3 1 21|13 14 11 18 8 6 11 51 50 25 22 11 12 17 66 67 67 66 66
i257972|Sørensen|Oliver|Denmark|CM AM|179|15 72 70 67 68 72 68 73 64 77 -1 3 3 24|67 66 45 57 69 68 57 74 75 73 70 69 69 61
i256508|Romero|David|Argentina|ST AM|179|16 72 79 73 55 70 39 63 81 71 1 3 2 23|71 38 64 67 74 77 49 81 61 83 53 17 40 55
i273884|Ordoñez|Christian|Argentina|CM DM|179|17 70 79 53 64 73 67 67 78 70 1 3 2 22|59 50 46 45 59 50 45 72 62 79 71 71 70 74
i278436|Troilo|Mariano|Argentina|CB|186|19 70 36 30 47 46 69 76 32 56 1 3 2 23|75 33 20 31 28 25 22 76 90 32 51 67 74 66
i246164|Valenti|Lautaro|Argentina|CB|186|21 69 64 51 55 59 69 75 62 79 -1 4 2 27|69 48 55 53 61 40 58 75 75 60 56 70 70 71
i272687|Cremaschi|Benjamin|United States|CM AM RM RW|179|23 68 73 57 64 72 60 55 72 50 1 3 3 21|38 48 39 63 52 58 51 55 58 71 69 65 65 53
i276743|Kouda|Rachid|Italy|CM DM|179|24 65 87 52 60 67 56 72 84 66 1 3 2 24|56 51 34 39 58 50 38 82 76 69 66 61 58 65
i75647|Britschgi|Sascha|Switzerland|RB RM|179|27 65 61 30 54 58 64 58 64 59 1 2 2 20|60 56 33 35 30 27 45 64 57 60 60 65 67 60
i275130|Elphege|Nesta|France|ST|179|12 65 52 64 47 59 30 73 39 56 -1 3 2 25|74 29 42 62 55 67 39 77 85 53 38 24 32 62
i270485|Carboni|Franco|Argentina|LB LM LW|179|14 63 54 40 55 58 62 61 56 53 -1 2 2 23|62 62 48 41 39 36 62 65 64 50 47 62 62 61
i278976|Amoran|Peter|Sweden|CB|186|18 63 59 28 45 50 62 67 58 55 1 2 2 22|59 33 30 40 25 22 22 69 75 51 51 63 62 61`,
ROM: `i230872|Svilar|Mile|Serbia|GK|189|1 85 60 81 78 86 58 85 60 32 1 3 1 27|22 18 22 37 18 14 23 73 61 66 42 13 24 28 79 81 86 85 78
i229582|Mancini|Gianluca|Italy|CB|186|4 84 69 50 61 66 85 82 57 85 1 3 2 30|84 45 34 47 59 48 38 82 79 35 74 86 85 87
i236403|Ndicka|Evan|Côte d Ivoire|CB|186|5 83 74 53 69 70 83 84 69 84 -1 3 2 27|81 65 30 33 54 49 59 86 82 50 74 85 83 86
i229668|Mario Hermoso||Spain|CB|186|2 81 71 49 72 69 82 80 71 76 -1 3 2 31|82 65 55 45 47 42 68 89 81 70 76 81 82 82
i80170|Wesley||Brazil|LB RB LM RM|179|3 80 90 63 75 81 75 77 91 81 1 3 3 22|66 76 58 56 67 62 68 84 74 90 74 76 76 78
i250723|Koné|Kouadio Manu|France|CM AM|179|6 81 74 74 77 83 77 83 77 82 1 3 4 25|71 69 53 54 78 72 70 86 84 79 79 76 81 82
i208268|Cristante|Bryan|Italy|CM DM|179|10 81 54 74 79 76 79 82 53 92 1 4 3 31|76 74 66 68 79 68 68 78 78 58 84 78 83 78
i233084|Molina|Nahuel|Argentina|RB RM|179|11 77 80 72 73 74 73 70 80 78 1 3 3 28|58 78 51 45 75 67 69 73 64 79 67 75 76 75
i211110|Dybala|Paulo|Argentina|AM ST|179|21 85 77 84 85 86 42 62 83 72 -1 3 5 32|68 84 87 88 87 81 89 76 62 86 82 45 42 48
i231447|Malen|Donyell|Holland|ST|179|9 83 86 83 73 85 38 68 89 71 1 4 4 27|74 72 61 74 76 86 76 77 66 88 61 34 33 65
i265695|Soulé|Matías|Argentina|AM ST|179|13 80 82 76 79 81 48 66 85 86 -1 4 4 23|62 75 79 69 81 76 83 76 64 85 78 53 50 42
i211515|Gollini|Pierluigi|Italy|GK|189|7 74 46 72 71 76 47 74 46 40 1 2 1 31|19 17 15 21 17 14 13 67 68 56 25 18 12 19 74 72 76 74 71
i228251|Pellegrini|Lorenzo|Italy|AM CM|179|15 78 72 77 79 78 71 71 73 77 1 4 3 30|69 76 79 80 78 76 74 75 68 77 80 69 71 71
i262745|El Aynaoui|Neil|Morocco|CM DM|179|16 77 64 63 76 76 72 75 62 82 1 3 3 25|69 75 53 79 64 61 66 81 75 69 79 78 74 64
i267861|Castro|Santiago|Argentina|ST|179|17 77 78 77 64 77 43 74 80 75 1 4 4 21|74 62 56 65 79 78 58 84 71 77 56 40 48 78
i72997|Rodrigo Mora||Portugal|AM CM LW ST|179|19 77 76 66 75 80 40 41 79 58 1 4 4 19|40 72 54 61 65 70 84 48 32 87 70 33 44 41
i270077|Koulierakis|Konstantinos|Greece|CB|186|23 76 66 44 57 65 76 78 68 76 -1 2 2 22|73 42 38 44 60 24 52 81 78 58 72 78 75 82
i258826|Rensch|Devyne|Holland|RM LM CB RB|179|8 75 79 59 70 73 74 66 77 70 1 4 3 23|67 71 38 42 50 65 48 75 61 74 69 76 78 72
i268728|Salah-Eddine|Anass|Morocco|LB LM|179|24 75 78 45 71 77 70 67 80 72 -1 3 3 24|55 72 41 37 41 44 67 72 64 80 72 73 73 67
i275291|Pisilli|Niccolò|Italy|CM AM|179|27 74 69 67 70 75 72 67 71 72 1 3 2 21|68 66 56 50 74 65 50 72 61 69 71 78 76 76
i277695|Ghilardi|Daniele|Italy|CB|186|12 74 61 42 49 54 76 73 57 71 1 2 2 23|75 42 30 45 29 48 33 77 74 47 53 78 78 71
i233189|Vásquez|Devis|Colombia|GK|189|14 72 36 68 71 75 38 70 36 19 1 3 1 28|14 14 13 16 7 8 11 62 68 38 25 9 12 22 72 68 75 70 71
i76410|Vaz|Robinio|France|ST|179|18 71 84 70 56 67 31 66 82 64 1 3 3 19|70 58 51 66 61 72 58 83 71 76 48 28 29 52
i276680|Ziółkowski|Jan|Poland|CB|186|20 70 64 28 46 53 71 69 63 66 1 2 2 21|69 29 29 34 24 22 25 71 69 48 53 69 75 74
i80075|Mannini|Mattia|Italy|RB|179|22 65 69 35 52 62 62 47 71 62 1 3 2 20|58 56 41 49 30 37 41 52 32 69 46 61 62 65
i79095|Arena|Antonio|Italy|ST|179|25 63 62 60 50 61 24 62 59 56 -1 2 2 17|65 33 33 52 56 62 42 69 69 51 49 21 18 48`,
TOR: `i235740|Paleari|Alberto|Italy|GK|189|1 74 31 71 71 75 32 79 31 30 1 3 1 34|16 14 13 15 7 8 10 57 58 51 29 12 13 22 72 71 75 79 71
i265650|Saúl Coco||Equatorial Guinea|CB|186|3 76 84 56 58 61 77 82 77 81 1 3 2 27|72 34 72 51 78 40 38 88 84 61 67 77 77 77
i258782|Ismajli|Ardian|Albania|CB|186|4 75 62 30 49 62 79 68 60 73 1 3 2 29|75 34 26 31 23 22 41 73 63 66 61 80 79 75
i278340|Comuzzo|Pietro|Italy|CB|186|5 75 52 31 52 60 77 69 53 66 1 2 2 21|73 44 20 24 25 30 30 71 67 52 51 79 76 79
i201389|Biraghi|Cristiano|Italy|LB LM|179|2 75 68 68 78 75 72 67 69 61 -1 3 3 33|70 84 88 75 76 58 82 73 66 71 75 73 73 75
i241095|Vlašić|Nikola|Croatia|AM CM|179|8 80 71 78 78 82 57 71 74 81 1 5 3 28|65 74 72 70 82 77 70 73 64 77 75 62 62 75
i258683|Ilić|Ivan|Serbia|CM DM|179|6 75 62 72 76 77 69 64 64 55 -1 3 3 25|58 72 63 59 76 69 72 66 65 72 78 70 72 72
i273883|Casadei|Cesare|Italy|CM DM|179|10 75 61 70 75 73 70 71 57 74 1 3 2 23|72 65 65 65 71 68 67 73 70 66 77 69 71 70
i248564|Aboukhlal|Zakaria|Morocco|AM RM LM CM|179|11 74 81 72 69 75 41 67 83 72 -1 5 4 26|49 66 52 65 70 75 70 69 64 83 63 20 44 68
i215333|Zapata|Duván|Colombia|ST|179|9 79 70 79 63 76 35 79 67 51 1 4 3 35|84 47 62 75 69 80 55 91 91 66 57 20 24 80
i226093|Adams|Ché|Scotland|ST|179|7 77 79 80 64 79 43 66 77 75 1 3 3 30|68 58 59 69 76 81 64 73 57 80 56 40 45 74
i270141|Israel|Franco|Uruguay|GK|189|13 74 30 70 70 78 31 73 30 23 1 3 1 26|10 11 10 11 8 6 14 65 80 33 40 11 12 16 77 70 78 73 70
i216816|Simeone|Giovanni|Argentina|ST|179|15 77 67 80 63 74 41 72 69 64 1 4 3 31|76 55 66 75 78 82 69 81 72 70 61 24 38 78
i243481|Pedersen|Marcus|Norway|RB RM|179|16 73 88 49 69 73 65 66 87 77 1 4 3 26|38 75 44 53 42 48 70 65 62 80 68 67 70 61
i269276|Oristanio|Gaetano|Italy|AM ST RW RM|179|17 73 84 72 69 76 51 55 82 58 -1 4 3 23|70 66 66 63 72 73 73 69 45 88 67 53 49 73
i233885|Cömert|Eray|Switzerland|CB DM CM|186|19 73 65 49 62 55 72 76 61 75 1 4 2 28|74 49 59 55 67 30 48 80 77 68 67 72 73 75
i273932|Gineitis|Gvidas|Lithuania|CM DM|179|21 72 42 62 72 71 64 63 41 61 -1 3 2 22|64 62 72 53 75 51 65 61 64 51 74 65 68 65
i262218|Fitz-Jim|Kian|Holland|CM AM|179|23 71 73 59 69 77 63 54 78 58 1 4 3 23|49 61 54 54 56 61 62 66 48 86 68 65 65 63
i236413|Kulenović|Sandro|Croatia|ST|179|24 70 76 72 54 60 41 76 76 63 1 4 2 26|74 41 65 80 59 78 51 88 78 65 49 24 47 83
i266257|İlkhan|Emirhan|Turkey|CM DM|179|27 70 59 58 67 76 61 45 62 57 1 3 3 22|52 54 52 50 59 57 59 46 34 75 70 69 65 59
i248474|Anjorin|Tino|England|CM DM|179|12 68 72 68 67 73 56 67 69 57 1 3 3 24|50 62 62 63 69 67 63 68 74 74 66 61 65 63
i238873|Pellegri|Pietro|Italy|ST|179|14 68 54 68 54 67 21 70 54 63 1 3 3 25|68 48 54 59 61 72 56 76 84 57 48 18 12 43
i72180|Fortini|Niccolò|Italy|LB LM|179|18 67 69 56 63 70 61 59 70 63 1 4 3 20|52 74 51 42 59 56 61 61 58 69 56 62 65 54
i78263|Cacciamani|Alessio|Italy|LB LM|179|20 66 78 50 60 66 60 57 76 72 -1 3 3 19|50 61 34 40 50 51 42 61 52 62 61 62 62 50
i279891|Mascardi|Diego|Italy|GK|189|22 65 33 63 63 66 31 62 33 22 1 3 1 19|15 16 13 16 5 9 12 55 59 40 26 12 10 22 65 63 66 62 63
i74931|Dalla Vecchia|Marco|Italy|CM AM|179|25 65 71 48 63 67 59 64 73 74 1 2 2 21|59 56 51 52 52 37 56 67 58 70 65 61 59 67`,
BOL: `i189908|Skorupski|Łukasz|Poland|GK|189|1 78 51 74 68 79 51 78 51 31 1 3 1 35|10 19 19 22 15 11 12 63 58 48 30 17 18 33 78 74 79 78 68
i240915|Juan Miranda||Spain|LB LM|179|3 76 78 62 74 71 72 70 77 78 -1 2 3 26|70 83 73 45 68 55 72 76 63 71 67 74 74 74
i248342|Heggem|Torbjørn|Norway|CB|186|4 75 69 48 61 66 74 82 65 80 -1 4 2 27|74 56 42 42 50 45 46 85 87 61 61 76 74 69
i259748|Vitík|Martin|Czech Republic|CB|186|5 75 70 39 57 62 75 75 67 60 1 3 2 23|75 40 30 22 34 33 32 84 83 48 62 74 78 72
i246656|Holm|Emil|Sweden|RB RM|179|2 75 82 62 67 68 71 77 80 67 1 3 3 26|62 74 45 59 65 57 62 84 83 55 64 71 76 75
i242280|Ferguson|Lewis|Scotland|DM CM|179|6 77 68 79 74 77 73 76 68 73 1 4 3 27|76 69 67 80 80 78 66 82 74 78 76 72 76 85
i244270|Moro|Nikola|Croatia|DM CM|179|16 75 60 73 75 74 72 71 60 71 1 4 3 28|72 71 69 68 78 67 68 74 70 68 78 74 76 74
i266500|Rowe|Jonathan|England|LM RM LW RW|179|8 76 83 73 69 78 48 60 85 59 1 4 3 23|65 72 52 61 76 72 70 75 57 80 56 52 51 63
i234671|Odgaard|Jens|Denmark|AM CM|179|10 76 70 78 72 74 50 74 71 71 -1 3 3 27|69 70 58 59 80 79 67 80 77 69 70 51 50 68
i233556|Orsolini|Riccardo|Italy|RM RW|179|11 82 80 82 78 83 54 69 81 78 -1 4 4 29|62 84 75 74 86 81 82 79 73 81 75 50 58 45
i242458|Dovbyk|Artem|Ukraine|ST|179|9 79 80 79 67 75 33 79 78 73 -1 4 3 29|79 48 58 84 78 78 63 91 83 68 69 26 28 74
i75741|Pessina|Massimo|Italy|GK|189|13 62 25 61 65 61 28 62 25 28 1 3 1 18|14 11 11 18 8 9 14 51 55 22 27 13 11 26 61 61 61 62 65
i268703|Cambiaghi|Nicolò|Italy|LM LW|179|15 76 73 74 72 79 43 60 72 56 1 5 3 25|63 76 52 58 72 75 70 69 58 75 70 48 51 69
i248385|Piccoli|Roberto|Italy|ST|179|7 75 79 75 56 67 35 78 78 68 1 3 2 25|72 46 45 69 70 78 42 89 84 54 50 28 41 71
i212404|Bernardeschi|Federico|Italy|RM RW|179|17 75 69 74 78 79 54 65 70 61 -1 3 4 32|58 80 79 74 79 69 83 69 69 78 71 58 52 58
i252060|Pobega|Tommaso|Italy|DM CM|179|19 74 70 76 69 76 74 74 69 67 1 4 3 27|74 69 62 60 81 75 64 82 76 74 71 76 76 75
i239770|Casale|Nicolò|Italy|CB|186|21 74 69 53 66 66 74 73 65 57 1 3 2 28|76 69 45 52 48 47 60 85 81 59 63 76 74 72
i231836|Karlsson|Jesper|Sweden|LW LM|179|23 74 72 74 70 78 40 59 79 60 1 3 4 28|44 68 74 75 77 71 81 69 58 84 66 42 43 58
i252440|Zortea|Nadir|Italy|RB RM|179|24 73 75 68 69 71 69 75 75 74 1 4 3 27|62 76 58 53 69 65 68 79 76 69 63 74 69 72
i74813|Amondarain|Mikel|Argentina|CM DM RM CB|179|27 73 75 66 70 73 68 74 74 89 1 3 2 21|63 66 51 53 67 67 55 74 67 72 74 70 69 73
i73502|Alhassane|Rahim|Niger|LB LM|179|12 71 86 45 58 63 65 72 85 87 -1 2 3 24|62 63 39 41 51 35 59 78 66 72 55 65 64 66
i269745|El Azzouzi|Oussama|Morocco|DM CM|179|14 70 62 61 67 72 65 64 64 59 1 3 3 25|67 55 45 53 59 58 56 70 64 67 71 69 66 71
i170320|De Silvestri|Lorenzo|Italy|RB RM|179|18 69 48 63 70 65 70 71 38 54 1 3 2 38|74 70 59 52 68 58 66 73 79 63 70 70 69 72
i278724|Helland|Eivind|Norway|CB|186|20 68 69 48 54 57 67 70 70 58 1 2 2 21|66 65 25 37 49 53 41 78 76 61 58 66 67 67`,
UDI: `i257288|Okoye|Maduka|Nigeria|GK|189|1 76 23 76 72 78 24 74 23 34 1 3 1 27|11 15 12 14 6 6 13 61 75 32 45 18 16 26 75 76 78 74 72
i242238|Solet|Oumar|France|CB|186|4 78 84 43 62 68 77 81 84 78 1 4 2 26|70 31 34 42 39 34 35 88 84 60 76 78 78 77
i190324|Kabasele|Christian|Belgium|CB|186|5 73 45 50 51 58 74 77 39 75 1 3 2 35|70 46 27 53 44 49 34 69 78 46 58 74 74 78
i271475|Bertola|Nicolò|Italy|CB|186|19 72 64 33 47 52 73 73 64 65 1 2 2 23|71 34 38 48 23 29 34 80 77 42 52 72 74 72
i220421|Kamara|Hassane|Côte d Ivoire|LB LM|179|3 72 78 62 67 74 66 60 78 75 -1 3 3 32|50 71 43 46 67 57 66 59 46 82 67 69 70 76
i243249|Ekkelenkamp|Jurgen|Holland|CM AM|179|6 75 67 69 74 74 66 75 64 77 1 3 3 26|66 66 68 55 69 69 70 75 76 67 75 66 68 72
i214658|Karlström|Jesper|Sweden|DM CM|179|10 75 68 60 72 71 71 78 68 89 1 3 2 31|62 64 59 48 62 57 66 74 75 64 74 72 73 74
i223866|Lovrič|Sandi|Slovenia|CM DM|179|15 73 54 64 74 73 66 59 55 58 1 3 3 28|55 66 65 50 68 62 68 58 55 62 76 68 68 68
i228349|Vojvoda|Mërgim|Kosovo|RB RM|179|11 76 62 54 76 76 75 67 61 65 1 4 3 31|70 79 58 35 62 45 68 70 66 70 75 76 72 70
i238067|Zaniolo|Nicolò|Italy|ST AM|179|9 76 74 77 73 75 47 75 73 65 -1 2 4 27|64 72 60 60 79 77 74 71 76 66 70 44 50 87
i231743|Davis|Keinan|England|ST|179|7 76 79 76 56 75 40 68 80 59 -1 3 3 28|78 50 40 65 65 80 50 84 66 65 50 40 38 80
i162297|Padelli|Daniele|Italy|GK|189|13 65 49 65 56 62 45 70 49 30 1 2 1 40|10 11 10 22 11 10 13 51 45 38 29 13 12 12 62 65 62 70 56
i268656|Zanoli|Alessandro|Italy|RB RM|179|2 72 78 54 64 70 69 67 75 69 1 3 3 25|60 67 42 52 48 59 63 73 66 69 67 66 74 66
i277708|Unai Gómez||Spain|AM LM CM LW|179|8 72 76 68 71 70 46 72 77 72 -1 3 3 23|73 64 62 60 62 70 73 82 70 69 66 35 51 72
i229973|Piotrowski|Jakub|Poland|CM DM|179|16 72 66 65 69 72 68 74 62 69 1 4 3 28|64 62 60 57 71 60 54 73 75 66 74 70 70 76
i241168|Chakvetadze|Giorgi|Georgia|LM AM LW ST|179|17 72 74 68 71 75 41 64 75 62 1 3 4 27|39 70 73 60 72 65 74 62 70 74 69 45 48 50
i258615|Oier Zarraga||Spain|CM DM|179|21 71 65 61 71 74 64 57 73 53 1 3 3 27|58 64 55 54 64 62 65 67 58 79 72 66 68 58
i274270|Rui Modesto||Angola|RB RM|179|23 70 89 59 63 71 62 65 88 75 1 4 3 26|51 69 42 47 64 58 62 70 59 80 60 60 68 66
i275522|Miller|Lennon|Scotland|CM DM|179|24 70 78 64 70 70 64 62 78 61 1 4 2 20|59 64 67 65 66 60 67 70 59 64 74 66 66 70
i264509|Abankwah|James|Republic of Ireland|CB RB|186|27 69 69 35 52 62 68 70 71 55 1 2 2 22|69 45 33 31 32 35 35 80 76 64 60 68 69 70
i241007|Ebosse|Enzo|Cameroon|CB|186|12 69 44 35 54 61 70 67 43 63 -1 3 2 27|68 56 31 41 38 28 51 64 68 46 53 72 72 69
i246832|Bayo|Vakoun Issouf|Côte d Ivoire|ST|179|14 68 74 68 54 67 25 67 75 55 1 3 3 29|68 55 44 69 61 70 58 76 68 69 43 21 18 78
i76411|Gueye|Idrissa|Senegal|ST|179|18 68 62 68 49 68 24 54 57 50 1 3 3 19|74 34 45 62 65 71 51 69 57 55 40 19 23 49
i70252|Goglichidze|Saba|Georgia|CB|186|20 68 53 25 44 50 69 71 54 66 1 3 2 22|70 28 29 38 22 21 29 71 73 35 51 68 70 72
i72324|Palma|Matteo|Germany|CB|186|22 67 60 29 42 49 67 70 55 61 1 3 2 18|68 33 20 26 24 29 26 72 74 45 42 71 66 71`,
LEC: `i210676|Falcone|Wladimiro|Italy|GK|189|1 84 26 79 78 85 27 84 26 28 1 2 1 31|13 17 12 29 20 19 16 60 62 33 26 8 13 15 80 79 85 84 78
i244717|Gallo|Antonino|Italy|LB LM|179|3 75 84 52 69 67 69 67 84 86 -1 2 2 26|65 75 60 48 50 48 70 75 59 71 64 74 69 61
i275783|Gaspar|Kialonda|Angola|CB|186|4 72 58 30 42 51 72 84 56 77 1 2 2 28|70 32 29 47 20 25 29 80 92 41 44 68 75 76
i259299|Siebert|Jamil|Germany|CB|186|5 70 66 33 50 52 68 79 64 68 1 3 2 24|68 30 29 35 35 23 31 73 88 51 61 64 72 74
i253139|Pierotti|Santiago|Argentina|RM RW RB|179|2 71 72 68 65 71 60 74 72 69 1 3 3 25|63 61 49 55 70 67 67 78 76 64 65 58 64 73
i236838|Maleh|Youssef|Morocco|CM DM|179|15 71 50 65 72 73 67 60 60 73 -1 3 3 28|51 71 63 64 59 65 76 55 51 74 72 70 69 68
i263469|Kaba|Mohamed|France|DM CM|179|16 69 58 56 58 69 67 71 55 68 1 3 2 24|58 36 45 42 53 51 41 67 73 57 65 70 64 69
i230107|Coulibaly|Lassana|Mali|DM CM AM|179|6 74 69 58 69 72 72 76 70 83 1 3 3 30|70 62 52 53 58 55 60 76 72 67 72 72 73 75
i277840|Gandelman|Omri|Israel|AM CM DM|179|10 71 56 72 65 69 70 75 53 67 -1 3 3 26|76 46 55 55 68 74 55 81 79 65 69 67 74 73
i241266|Geubbels|Willem|France|ST|179|9 72 78 72 60 72 27 67 76 73 1 3 3 25|62 54 46 74 63 75 57 76 70 71 53 21 21 50
i273915|Štulić|Nikola|Serbia|ST|179|7 70 48 73 60 66 28 74 35 62 1 3 2 24|72 59 59 68 69 75 50 73 82 63 48 30 28 67
i239573|Bleve|Marco|Italy|GK|189|13 69 21 69 74 74 19 66 21 28 1 3 1 30|11 10 10 10 7 8 12 48 53 24 27 8 15 19 72 69 74 66 74
i271197|Banda|Lameck|Zambia|LM LW|179|8 70 86 66 59 76 30 44 86 50 1 4 3 25|48 63 49 66 63 65 65 56 40 76 56 25 35 41
i271539|Danilo Veiga||Portugal|RB RM|179|11 69 68 57 60 68 67 70 69 66 1 3 2 23|65 63 48 57 54 56 57 75 73 68 58 67 72 67
i271198|Berisha|Medon|Albania|CM AM|179|17 69 43 59 68 67 61 57 52 61 1 4 2 22|54 52 64 49 56 58 74 52 50 63 72 70 66 72
i70555|Tiago Gabriel||Portugal|CB|186|19 69 56 35 46 52 69 78 53 69 1 2 2 21|69 28 35 47 22 35 35 77 87 54 42 67 72 68
i270888|Jean|Gaby|France|CB|186|21 69 46 33 46 50 70 72 45 66 -1 3 2 26|71 38 29 48 34 26 37 72 74 42 53 69 71 72
i247668|N’Dri|Konan|Côte d Ivoire|RM RW|179|23 68 86 66 61 73 51 53 89 41 -1 3 3 25|64 64 48 51 62 66 62 73 51 84 58 52 48 68
i74502|Kouassi|Owen|Côte d Ivoire|RB CB DM|179|24 68 72 35 50 53 68 79 67 82 1 3 2 23|72 52 32 38 39 28 44 83 80 57 49 65 71 72
i266848|Ngom|Oumar|Mauritania|DM CM|179|27 66 53 49 59 66 62 65 51 63 1 3 2 22|48 42 38 46 43 54 52 56 66 61 64 62 66 66
i247528|Ndaba|Corrie|Republic of Ireland|LB CB DM|179|12 66 69 28 55 60 64 73 70 63 -1 3 2 26|66 58 25 38 24 22 41 80 82 62 54 65 65 61
i263949|Fofana|Sadik|Togo|DM CM|179|14 65 64 45 56 61 65 69 58 55 1 3 2 23|66 45 42 48 42 40 48 72 75 53 63 61 68 70
i80604|Kovač|Niko|Bosnia and Herzegovina|CM DM|179|18 62 56 55 63 65 52 62 58 51 1 4 2 21|46 54 51 58 58 48 66 57 67 61 63 53 58 63
i80606|Gorter|Olaf|Holland|DM CM|179|20 62 49 51 60 58 59 58 42 55 1 3 2 21|57 49 70 55 57 45 68 54 58 54 61 61 62 61
i274928|Esposito|Sebastian|Australia|CB|186|22 62 57 29 39 50 63 61 56 54 1 3 2 21|65 22 20 24 27 28 21 67 65 55 43 59 66 60`,
COM: `i228413|Audero|Emil|Indonesia|GK|189|1 79 55 76 74 81 53 78 55 25 1 3 1 29|19 13 12 22 19 16 12 67 55 53 29 11 17 24 81 76 81 78 74
i273875|Álex Valle||Spain|LB CM|179|3 75 85 58 71 72 70 66 84 75 -1 3 3 22|68 72 49 55 58 53 68 76 59 79 71 68 73 70
i230918|Chalobah|Trevoh|England|CB|186|4 80 65 53 69 69 81 78 64 67 1 3 3 27|81 62 44 45 62 46 65 86 83 51 75 82 80 76
i210719|Kempf|Marc-Oliver|Germany|CB|186|5 76 69 46 61 66 76 79 66 78 -1 4 2 31|77 48 39 52 48 36 44 86 82 61 69 78 73 71
i259075|Yan Couto||Brazil|RB RM RW|179|2 77 76 62 78 84 71 59 84 72 1 3 4 24|44 82 43 55 58 63 77 53 51 88 74 74 72 66
i242201|Luis Milla||Spain|CM DM|179|8 81 68 73 84 78 77 76 69 90 1 3 3 31|49 88 84 75 79 69 87 65 68 68 80 84 80 79
i254579|Da Cunha|Lucas|France|DM CM|179|6 78 77 72 76 81 75 59 80 81 -1 3 3 25|58 70 77 68 80 66 76 61 42 83 75 78 79 72
i262842|Baturina|Martin|Croatia|AM LM CM LW|179|10 79 76 72 79 83 62 58 78 68 1 4 3 23|52 75 75 72 74 70 77 66 55 78 78 58 62 49
i277846|Nico Paz||Argentina|AM ST|179|11 84 81 78 79 84 54 68 82 81 -1 3 4 21|51 69 80 61 86 80 72 74 71 80 80 61 67 42
i239977|Kühn|Nicolas|Germany|RM RW|179|9 76 90 71 68 80 47 63 88 65 -1 4 4 26|53 67 66 58 70 72 75 72 61 89 64 40 54 65
i201153|Morata||Spain|ST|179|7 78 77 77 72 76 32 74 79 64 1 4 3 33|81 70 52 75 76 76 78 91 78 76 71 28 17 70
i225149|Butez|Jean|France|GK|189|13 78 52 79 84 79 49 76 52 42 1 4 1 31|20 14 14 41 11 20 13 69 64 37 66 17 14 21 74 79 79 76 84
i246646|Caqueret|Maxence|France|DM CM AM|179|15 78 72 67 77 80 75 63 75 70 1 3 3 26|51 69 70 72 65 66 70 62 52 85 79 79 81 81
i267991|Perrone|Máximo|Argentina|DM CM|179|16 78 68 55 70 77 75 62 68 81 -1 3 2 23|67 49 35 44 53 54 60 62 46 74 78 79 75 76
i261478|Douvikas|Tasos|Greece|ST|179|17 78 77 78 67 76 37 70 79 74 1 4 3 27|76 60 50 74 70 81 69 86 71 76 70 39 31 58
i275324|Diao|Assane|Senegal|RM LM RW LW|179|19 76 90 74 67 77 38 67 91 65 1 4 4 20|45 70 54 61 74 79 58 73 70 82 63 43 36 61
i75055|Jesús Rodríguez||Spain|LM LW|179|21 76 79 69 72 78 35 52 82 61 1 3 3 20|58 72 55 61 68 70 69 66 49 83 70 36 33 47
i70966|Jacobo Ramón||Spain|CB|186|23 76 69 41 54 59 78 73 69 66 1 3 2 21|78 39 33 40 40 35 30 85 77 58 62 75 79 68
i84630|Kaiki||Brazil|LB LM|179|24 75 78 46 66 72 74 75 74 74 -1 2 3 23|52 71 40 48 48 39 69 74 79 78 67 74 76 68
i77163|Smolčić|Ivan|Croatia|RB RM|179|27 75 64 56 66 71 77 73 64 68 1 4 2 26|72 65 44 50 51 55 61 78 73 60 67 79 77 78
i255900|Törnqvist|Noel|Sweden|GK|189|12 73 49 71 68 72 46 75 49 34 -1 2 1 24|13 11 12 15 14 12 15 64 62 42 40 17 16 36 71 71 72 75 68
i237586|Dossena|Alberto|Italy|CB|186|14 73 39 40 53 58 74 72 40 60 1 3 2 27|74 46 32 47 46 29 42 73 78 57 58 75 75 72
i251464|Van der Brempt|Ignace|Belgium|RB|179|18 72 70 57 68 69 70 67 71 60 1 2 3 24|61 72 38 43 50 59 52 72 67 69 70 67 74 75
i221331|Mazzitelli|Luca|Italy|CM DM CB|179|20 72 42 70 73 72 67 63 45 48 1 4 3 30|67 69 72 58 72 68 72 64 66 60 75 72 68 74
i223524|Goldaniga|Edoardo|Italy|CB|186|22 72 44 34 50 55 74 73 37 58 1 3 2 32|72 44 33 38 38 26 38 72 80 65 58 73 74 75
i279239|Addai|Jayden|Holland|RM RW|179|25 71 80 65 64 74 33 55 81 57 -1 2 4 21|45 66 49 60 65 65 72 64 58 81 63 23 36 41`,
CAG: `i255303|Caprile|Elia|Italy|GK|189|1 80 50 76 76 85 51 80 50 35 1 3 1 25|11 11 14 18 9 7 14 64 58 60 40 6 14 26 79 76 85 80 76
i266636|Obert|Adam|Slovakia|LB CB|179|3 75 72 58 70 69 73 72 75 73 -1 2 2 24|69 74 49 52 56 56 71 79 74 71 71 75 74 65
i220523|Mina|Yerry|Colombia|CB|186|4 76 46 50 51 54 76 84 44 61 1 3 2 31|76 43 32 69 45 44 39 82 94 31 55 74 79 87
i278668|Zé Pedro||Portugal|CB|186|5 73 70 52 66 66 73 75 73 67 1 2 2 29|71 65 62 65 50 47 62 84 78 72 70 75 74 74
i252964|Zappa|Gabriele|Italy|RB CB RM|179|2 73 76 60 66 67 69 68 70 77 1 2 2 26|62 75 45 48 53 59 65 70 64 71 62 72 70 67
i248857|Felici|Mattia|Italy|LM LB|179|8 72 90 67 65 75 48 53 90 60 1 3 3 25|47 69 54 62 65 67 72 58 42 84 56 52 48 69
i254982|Adopo|Michel Ndary|France|CM DM|179|6 73 70 62 67 73 70 79 67 82 1 3 3 26|68 58 50 50 68 57 59 77 78 69 71 74 74 77
i272725|Prati|Matteo|Italy|DM CM|179|10 72 53 67 72 71 68 66 50 73 1 3 3 22|67 68 59 56 72 63 69 65 65 69 75 71 68 62
i71730|Albarracín|Agustín|Uruguay|LM RM AM LW|179|11 68 72 69 68 71 41 44 75 54 -1 2 3 21|58 69 74 64 70 71 74 57 41 83 66 45 32 38
i247888|Esposito|Sebastiano|Italy|ST AM|179|9 76 78 78 78 77 50 72 78 74 1 5 4 24|69 78 82 79 78 78 80 80 71 79 75 50 51 71
i255611|Maldini|Daniel|Italy|ST AM|179|7 74 78 71 75 77 42 65 79 59 1 4 3 24|70 75 78 70 78 66 78 81 73 70 69 35 50 46
i231073|Radunović|Boris|Serbia|GK|189|13 69 38 68 69 71 40 68 38 32 1 3 1 30|15 15 15 22 15 19 15 65 72 46 31 22 15 29 69 68 71 68 69
i266596|Fazzini|Jacopo|Italy|AM CM|179|15 72 62 68 71 76 61 54 65 68 1 3 3 23|55 69 59 51 69 68 60 53 42 73 73 68 63 68
i78037|Rodríguez|Juan|Uruguay|CB|186|16 72 62 42 52 53 72 76 65 63 -1 2 2 21|70 43 29 39 40 38 44 80 82 48 56 72 74 77
i263882|Fadera|Alieu|Gambia|LW LM|179|17 71 79 64 64 76 58 66 77 57 1 4 3 24|55 66 47 51 64 64 66 73 68 83 58 48 65 72
i222400|Winks|Harry|England|DM CM|179|19 71 51 60 71 70 67 66 53 72 1 3 3 30|50 66 68 56 67 54 72 57 61 72 72 69 68 74
i229743|Deiola|Alessandro|Italy|CM DM|179|21 70 61 68 64 65 70 81 65 84 1 3 2 31|69 54 62 54 70 63 58 78 80 64 67 73 72 79
i73095|Idrissi|Riyad|Italy|LB|179|23 70 80 59 57 67 66 66 79 74 -1 2 2 21|58 58 47 50 56 58 56 72 60 71 53 69 67 68
i252386|Kevin Carlos||Spain|ST|179|24 70 60 69 52 68 27 82 53 74 1 3 2 25|72 37 46 57 67 68 38 83 92 56 44 20 21 69
i273917|Aurelio|Giuseppe|Italy|LB LM|179|27 69 88 63 62 63 62 78 87 79 -1 3 3 26|67 62 59 59 61 62 68 89 81 82 62 62 61 66
i277872|Kofler|Raphael|Italy|CB|186|12 69 56 50 61 62 67 82 42 76 1 4 2 21|67 57 46 50 53 42 55 74 90 67 63 65 68 69
i252942|Borrelli|Gennaro|Italy|ST|179|14 69 54 69 49 63 29 78 45 58 1 2 2 26|69 32 35 64 56 74 37 76 92 54 49 29 25 70
i70049|Mutandwa|Kingstone|Zambia|ST|179|18 68 73 68 54 65 33 63 75 51 1 3 3 23|67 53 43 60 66 69 59 76 68 72 43 29 32 64
i73838|Sherri|Alen|Albania|GK|189|20 66 45 63 67 65 44 64 45 35 1 3 1 28|13 18 14 16 12 11 20 63 69 52 36 8 14 35 69 63 65 64 67
i80407|Liteta|Joseph|Zambia|CM DM|179|22 66 63 53 61 68 65 65 69 64 1 3 3 20|58 48 41 47 56 50 55 66 61 76 66 69 68 76
i76431|Romano|Alessandro|Switzerland|DM CM|179|25 65 64 62 63 64 60 64 66 68 -1 3 2 20|50 56 60 59 67 60 60 62 63 63 66 61 62 62`,
FIO: `i193080|De Gea||Spain|GK|189|1 83 47 80 76 85 46 84 47 30 1 2 1 35|18 17 19 29 12 13 21 56 38 60 39 21 20 15 81 80 85 84 76
i258976|Parisi|Fabiano|Italy|LB RB CM|179|3 75 75 66 70 77 73 63 76 64 -1 3 2 25|57 74 70 55 72 60 72 69 58 76 71 74 74 73
i240777|Ranieri|Luca|Italy|CB|186|4 75 74 42 60 68 75 72 74 70 -1 3 2 27|74 63 41 48 37 37 61 80 70 61 61 76 74 76
i260105|Drăgușin|Radu|Romania|CB|186|5 74 67 38 57 64 75 74 65 67 1 3 2 24|74 46 33 49 40 27 49 81 77 56 60 75 75 72
i278928|Álex Jiménez||Spain|RB RM|179|2 79 85 55 71 78 76 64 87 82 1 4 2 21|65 78 48 46 50 55 73 70 46 83 67 77 78 83
i225439|Mandragora|Rolando|Italy|CM DM|179|6 77 46 74 75 74 76 69 46 80 -1 3 3 29|67 71 64 55 84 69 66 64 64 66 76 76 78 67
i260823|Fagioli|Nicolò|Italy|DM CM|179|16 76 78 65 79 80 71 60 78 70 1 4 3 25|60 71 68 68 74 56 79 68 51 76 81 72 75 66
i238004|Guðmundsson|Albert|Iceland|ST LW AM LM|179|8 77 86 77 71 81 37 68 86 71 1 4 3 29|74 65 63 80 76 78 74 85 69 85 64 31 40 55
i272783|Atta|Arthur|France|CM AM|179|10 76 78 70 73 78 64 76 78 76 1 3 4 23|60 60 54 58 74 66 70 80 78 73 77 66 68 70
i279173|Mastantuono|Franco|Argentina|RM RW AM|179|15 77 74 71 75 79 50 65 78 71 -1 3 3 19|47 72 74 70 72 70 74 65 60 82 72 53 51 69
i236610|Kean|Moise|Italy|ST|179|9 82 85 82 59 81 41 74 84 82 1 3 3 26|79 53 48 65 71 88 69 88 73 79 46 33 38 65
i236758|Christensen|Oliver|Denmark|GK|189|13 71 45 69 69 74 44 69 45 42 1 2 1 27|9 10 11 10 6 5 16 62 64 33 44 13 15 32 72 69 74 69 69
i234112|Dodô||Brazil|RB RM|179|11 78 85 59 75 79 71 65 83 91 1 3 3 27|58 78 52 50 52 60 71 66 48 80 68 72 72 74
i257290|João Mário||Portugal|RB RM|179|17 76 77 63 72 76 72 55 85 68 1 4 3 26|74 79 47 67 61 60 57 74 45 79 68 74 72 61
i246431|Sottil|Riccardo|Italy|LM LW|179|19 74 85 66 68 76 34 44 86 43 1 3 4 27|42 69 45 69 64 66 60 54 42 77 62 30 35 50
i240452|Nzola|M Bala|Angola|ST|179|7 73 79 70 61 70 29 79 80 57 -1 3 2 30|71 52 54 74 66 68 60 93 93 65 60 29 24 68
i271019|Fabbian|Giovanni|Italy|CM AM|179|21 73 61 70 72 74 67 64 65 49 1 4 3 23|71 65 64 58 73 69 68 76 70 75 74 70 69 66
i238370|Pongračić|Marin|Croatia|CB|186|23 73 52 27 54 62 72 79 44 67 1 3 2 28|74 30 25 30 25 21 34 77 86 62 63 74 72 76
i236791|Barák|Antonín|Czech Republic|AM CM|179|24 72 70 72 73 73 65 77 71 74 -1 3 4 31|68 75 72 70 71 69 76 83 84 75 74 67 65 64
i74735|Inao Oulaï|Christ Ravynel|Côte d Ivoire|DM AM CM|179|27 72 76 59 69 76 66 66 77 85 1 3 3 20|50 64 58 54 64 53 68 63 54 86 74 68 70 73
i276682|Ndour|Cher|Italy|CM DM|179|12 72 67 65 69 72 64 72 67 66 1 4 3 22|65 62 57 54 66 61 65 77 79 60 73 67 69 61
i257785|Brescianini|Marco|Italy|CM AM|179|14 72 56 70 68 72 67 72 54 69 -1 3 2 26|64 57 57 54 73 70 56 70 74 58 72 68 69 73
i263229|Pellegrino|Mateo|Argentina|ST|179|18 71 46 74 55 68 35 78 42 71 -1 4 2 24|74 42 51 68 76 76 45 78 89 49 48 24 42 61
i87432|Viery||Brazil|CB|186|20 70 59 43 60 58 69 73 56 65 -1 3 2 21|68 51 34 50 45 40 39 74 78 42 69 66 74 69
i219584|Lezzerini|Luca|Italy|GK|189|22 69 46 67 62 71 48 70 46 32 1 2 1 31|12 13 14 25 19 13 15 63 66 41 22 18 19 24 70 67 71 70 62
i77851|Víctor Valdepeñas||Spain|CB LB LM|186|25 66 70 41 56 57 64 69 72 62 -1 2 2 19|68 63 27 39 42 41 40 78 72 57 51 60 70 69`,
GEN: `i232229|Bijlow|Justin|Holland|GK|189|1 75 41 74 75 76 42 73 41 25 1 2 1 28|11 10 10 18 10 8 12 62 65 51 46 10 12 22 75 74 76 73 75
i238516|Østigård|Leo|Norway|CB|186|3 76 50 37 53 62 75 80 57 73 1 3 2 26|80 48 24 42 32 33 46 89 78 66 58 74 72 89
i244349|Vásquez|Johan|Mexico|CB|186|4 75 53 35 60 62 77 74 50 87 -1 2 2 27|74 65 40 45 35 32 40 69 62 51 60 79 76 88
i276477|Marcandalli|Alessandro|Italy|CB|186|5 72 61 40 51 52 72 73 53 62 1 3 2 23|69 40 37 35 45 33 40 73 77 44 50 74 74 76
i240787|Traoré|Hamed Junior|Côte d Ivoire|LM LW|179|2 75 81 70 71 76 56 61 80 68 1 3 3 26|59 71 67 64 67 71 65 70 58 79 70 41 60 59
i242633|Frendrup|Morten|Denmark|DM CM|179|8 76 76 61 66 75 74 69 77 94 1 3 3 25|67 50 45 45 69 58 56 70 54 72 74 74 78 76
i229752|Sow|Djibril|Switzerland|CM DM|179|6 76 76 73 73 75 74 78 73 85 1 4 3 29|64 70 62 58 68 74 68 70 75 74 73 76 75 77
i269312|Baldanzi|Tommaso|Italy|AM CM|179|10 75 76 72 72 76 45 42 78 50 -1 3 3 23|51 69 64 58 78 69 75 54 32 83 68 33 52 53
i260653|Norton-Cuffy|Brooke|England|RB RM|179|11 75 82 49 66 75 70 68 83 78 1 3 3 22|66 74 42 45 42 48 59 76 60 74 65 67 74 74
i263829|Vitinha||Portugal|ST AM|179|9 75 73 76 67 77 38 71 76 72 1 3 3 26|69 62 56 65 79 76 63 76 63 75 62 40 40 86
i256899|Colombo|Lorenzo|Italy|ST|179|7 74 76 76 55 72 30 75 77 75 -1 3 2 24|72 45 53 67 78 75 55 84 75 73 42 22 30 74
i70524|Stolz|Franz|Austria|GK|189|13 67 30 65 64 66 33 66 30 28 1 3 1 25|10 11 10 18 9 5 14 58 69 35 16 11 12 25 68 65 66 66 64
i236295|Aarón Martín||Spain|LB LM|179|15 74 50 54 75 75 73 59 64 78 -1 3 3 29|75 84 85 50 65 43 81 66 48 77 69 70 76 61
i240938|Junior Messias||Brazil|CM AM|179|16 72 78 73 70 77 60 49 78 51 -1 3 3 35|62 68 71 62 76 74 74 62 43 76 70 66 69 56
i264436|Ellertsson|Mikael Egill|Iceland|CM RB LB AM|179|17 71 67 70 68 73 68 69 63 80 -1 3 3 24|56 74 50 65 72 68 66 64 61 74 70 69 74 74
i206159|Sabelli|Stefano|Italy|RB RM|179|19 71 65 39 59 61 70 58 62 80 1 3 3 33|65 66 50 48 48 35 58 56 44 69 58 67 74 65
i274082|Matturro|Alan|Uruguay|CB|186|21 70 64 30 54 55 71 71 62 66 -1 3 2 21|72 52 31 35 21 22 30 78 74 55 53 69 70 70
i276178|Havel|Elias|Austria|ST LW LM|179|23 69 89 67 62 67 28 67 90 68 1 3 3 23|61 62 54 68 63 70 59 80 67 72 54 25 26 63
i258147|Mitaj|Mario|Albania|LB LM|179|24 69 77 35 65 69 62 68 77 77 -1 3 2 23|65 69 26 31 36 32 46 75 63 66 72 66 67 65
i87430|Puczka|David|Austria|LB LM|179|27 68 63 61 67 64 64 59 66 69 -1 3 2 21|62 67 74 79 56 62 76 62 51 52 66 65 68 65
i78316|Meichtry|Franz-Ethan|Switzerland|AM LM RM CM|179|12 68 70 67 59 71 48 60 74 74 1 3 3 21|38 48 49 52 67 73 58 58 60 80 61 57 52 43
i271882|Otoa|Sebastian|Denmark|CB|186|14 68 58 35 49 50 68 69 52 53 1 3 2 22|62 45 26 42 29 33 39 71 78 47 51 69 72 68
i79913|Amorim||Brazil|CM DM|179|18 67 61 60 63 74 59 58 67 66 1 3 3 21|47 58 50 60 54 58 51 54 53 73 62 58 64 62
i76172|Venturino|Lorenzo|Italy|RM LM RW LW|179|20 65 69 53 58 65 23 54 67 60 1 2 3 20|40 66 32 53 32 61 42 49 53 61 56 21 22 48
i225432|Sommariva|Daniele|Italy|GK|189|22 62 40 56 62 68 42 59 40 31 1 2 1 29|19 15 20 21 17 18 20 57 57 37 23 19 17 27 64 56 68 59 62
i83887|Wiafe|Samuel|Italy|CM AM|179|25 62 66 58 59 66 51 58 67 60 1 3 2 18|40 51 48 56 56 59 51 54 61 77 61 56 56 51`,
LAZ: `i278032|Mandas|Christos|Greece|GK|189|1 74 22 71 72 78 23 70 22 23 1 3 1 24|10 11 12 18 5 8 12 46 45 39 20 14 12 19 76 71 78 70 72
i251530|Nuno Tavares||Portugal|LB LM|179|3 76 83 67 72 79 68 72 81 75 -1 4 3 26|61 83 66 42 74 61 79 77 69 79 67 67 70 73
i210413|Romagnoli|Alessio|Italy|CB|186|4 81 58 40 56 69 82 82 59 82 -1 3 2 31|83 36 24 34 46 30 35 85 82 52 70 81 82 82
i232658|Doekhi|Danilho|Holland|CB|186|5 79 63 42 58 61 80 85 57 80 1 3 2 28|86 46 29 33 31 39 39 88 89 64 68 76 81 82
i224031|Marušić|Adam|Montenegro|RB LB RM LM|179|2 78 79 66 67 74 74 78 78 83 1 4 3 33|74 76 54 58 77 56 76 85 76 64 55 75 74 76
i239807|Frattesi|Davide|Italy|CM AM|179|8 80 80 77 77 80 73 74 80 79 1 4 3 26|71 67 65 66 74 79 71 81 69 78 79 73 77 77
i255009|Taylor|Kenneth|Holland|CM DM|179|6 78 69 77 78 80 67 69 75 79 -1 5 3 24|60 76 71 74 77 78 75 64 63 77 77 69 67 73
i255001|Rovella|Nicolò|Italy|DM CM|179|10 78 73 63 77 79 75 66 72 75 1 4 3 24|62 67 71 60 76 52 74 68 56 80 80 80 76 78
i220502|Zaccagni|Mattia|Italy|LW LM|179|11 82 87 78 77 84 57 62 88 84 1 4 4 31|66 74 71 72 76 79 70 73 50 93 77 58 58 61
i246242|Dia|Boulaye|Senegal|ST AM|179|9 78 83 79 66 78 43 66 78 63 1 4 3 29|74 55 49 81 74 78 56 80 66 76 64 38 42 65
i248729|Isaksen|Gustav|Denmark|RW RM|179|7 76 88 72 69 77 41 54 84 67 -1 4 3 25|58 75 48 53 72 74 70 66 48 81 61 40 40 52
i277802|Motta|Edoardo|Italy|GK|189|13 69 18 67 68 68 20 66 18 24 1 2 1 21|13 11 12 16 7 8 13 56 70 26 30 15 12 20 74 67 68 66 68
i211361|Cataldi|Danilo|Italy|CM DM|179|15 78 65 72 78 78 73 66 68 76 1 4 3 32|66 69 80 66 80 66 80 68 57 73 78 76 73 75
i228302|Pedraza||Spain|LB LM|179|16 76 77 71 72 73 73 71 77 70 -1 2 3 30|67 77 57 64 69 70 74 79 72 75 68 70 75 69
i256325|Šutalo|Josip|Croatia|CB|186|17 76 72 32 63 71 75 78 73 70 1 3 2 26|74 45 22 39 29 27 29 87 85 60 76 79 74 70
i235374|Lazzari|Manuel|Italy|RB RM|179|19 75 89 61 75 81 68 51 89 62 1 3 3 32|44 80 58 55 57 67 68 55 39 89 73 72 70 66
i219581|Gigot|Samuel|France|CB|186|21 75 55 38 62 60 75 73 50 52 1 3 2 32|74 61 33 45 33 35 37 77 80 57 67 78 75 81
i258890|Dele-Bashiru|Fisayo|Nigeria|AM CM|179|23 74 84 72 65 76 68 72 79 62 1 3 3 25|61 51 53 53 74 69 54 81 77 77 68 69 72 70
i263929|Cancellieri|Matteo|Italy|RW RM|179|24 74 81 73 70 76 41 65 76 62 -1 3 4 24|64 72 70 67 78 71 76 75 67 82 65 38 42 59
i264257|Noslin|Tijjani|Holland|ST|179|27 74 75 73 66 78 43 60 76 48 1 4 4 27|74 72 53 68 70 74 72 79 62 77 59 42 42 66
i243237|Pellegrini|Luca|Italy|LB LM|179|12 74 66 54 66 76 72 55 74 62 -1 4 3 27|65 76 39 49 60 46 63 61 42 70 65 69 76 75
i206098|Patric||Spain|CB|186|14 74 55 53 68 70 76 62 58 54 1 3 2 33|76 69 48 51 57 49 46 72 59 68 70 78 74 79
i266123|Provstgaard|Oliver|Denmark|CB|186|18 70 60 39 53 62 68 77 58 66 -1 2 2 23|72 40 36 38 34 32 40 81 84 53 60 71 68 70
i74071|Floriani Mussolini|Romano|Italy|RM LM RB LB|179|20 68 70 57 65 67 66 64 63 64 1 3 3 23|61 74 45 48 61 51 56 68 65 56 62 67 68 60
i73423|Artistico|Gabriele|Italy|ST|179|22 68 65 70 55 68 29 68 69 69 1 3 2 24|65 45 45 70 66 74 62 72 68 71 48 26 34 65
i71397|Renzetti|Davide|Italy|GK|189|25 62 20 60 61 62 22 62 20 29 1 3 1 20|16 14 14 16 13 9 15 50 55 23 21 9 12 25 59 60 62 62 61`,
ATA: `i252154|Carnesecchi|Marco|Italy|GK|189|1 86 24 85 76 87 30 86 24 28 1 3 1 26|20 11 12 17 10 8 18 59 55 40 31 13 22 27 84 85 87 86 76
i246875|Kossounou|Odilon|Côte d Ivoire|CB|186|3 79 77 35 62 65 80 79 70 68 1 3 2 25|78 59 23 32 39 26 34 80 84 62 72 79 80 79
i265188|Scalvini|Giorgio|Italy|CB|186|4 79 73 36 59 62 80 80 73 69 1 3 2 22|76 42 22 35 42 25 35 88 85 48 62 82 80 81
i260697|Hien|Isak|Sweden|CB|186|5 79 65 37 49 59 80 83 57 65 1 3 2 27|75 28 25 45 39 30 29 83 91 48 58 81 83 83
i253002|Raspadori|Giacomo|Italy|ST AM LW LM|179|2 78 79 78 72 83 28 61 81 73 1 4 4 26|69 62 65 76 78 79 72 74 55 84 66 26 23 59
i266866|Éderson||Brazil|CM DM|179|8 82 81 73 78 80 80 81 86 92 1 3 3 27|66 71 50 67 74 72 65 83 76 69 82 81 84 80
i208461|de Roon|Marten|Holland|CM DM|179|6 80 52 73 78 76 83 78 41 90 1 3 3 35|76 74 54 80 78 68 61 70 69 59 83 84 86 86
i247229|Bellanova|Raoul|Italy|RB RM|179|10 78 85 54 71 75 73 77 79 80 1 3 3 26|70 78 33 41 40 61 60 83 77 65 69 72 75 70
i262113|Zalewski|Nicola|Poland|LM AM LW CM|179|11 78 88 66 74 78 65 64 88 81 1 5 3 24|48 76 72 69 69 60 76 66 54 80 68 68 68 66
i251470|De Ketelaere|Charles|Belgium|AM ST|179|9 81 73 78 81 82 57 67 73 72 -1 3 4 25|76 78 72 69 81 76 79 80 68 79 80 60 61 56
i216150|Zappacosta|Davide|Italy|RM LM RB LB|179|7 79 73 73 78 77 75 67 74 82 1 3 3 34|70 84 59 59 75 72 79 71 56 71 76 78 75 75
i216065|Sportiello|Marco|Italy|GK|189|13 76 48 72 74 76 44 79 48 37 1 2 1 34|18 13 21 21 17 18 30 67 66 55 52 29 17 23 75 72 76 79 74
i223273|Pašalić|Mario|Croatia|CM AM DM|179|15 79 63 76 78 77 66 75 62 84 1 4 4 31|68 69 59 61 74 78 69 73 71 72 78 74 68 76
i207993|Kolašinac|Sead|Bosnia and Herzegovina|CB|186|16 78 65 62 68 69 78 80 65 68 -1 2 2 33|76 71 42 54 58 60 61 85 84 57 63 76 79 83
i256115|Samardžić|Lazar|Serbia|AM CM|179|17 78 71 74 75 79 61 57 72 59 -1 3 4 24|43 66 66 50 80 74 76 58 57 77 78 65 67 52
i226710|Scamacca|Gianluca|Italy|ST|179|19 78 60 80 66 73 38 72 53 51 1 3 3 27|83 44 68 68 78 81 69 85 86 61 70 30 33 58
i241390|Elmas|Eljif|North Macedonia|AM CM|179|21 76 68 70 73 79 65 69 74 76 1 4 4 26|60 68 60 61 71 68 64 72 65 82 73 69 67 68
i277839|Krstović|Nikola|Montenegro|ST|179|23 76 60 78 58 72 27 73 58 71 1 4 2 26|76 48 66 70 74 81 58 81 79 63 47 21 21 58
i246877|Gaetano|Gianluca|Italy|AM DM CM|179|24 74 71 72 74 77 63 60 75 48 1 3 3 26|61 71 70 70 74 71 75 72 63 72 74 69 66 64
i256035|Sulemana|Kamaldeen|Ghana|LM AM ST LW|179|27 74 88 67 69 78 30 54 92 62 1 4 4 24|45 66 50 55 66 67 74 64 50 88 64 30 28 50
i74483|Ahanor|Honest|Italy|CB|186|12 74 66 43 58 66 76 67 64 59 -1 3 2 18|69 61 40 42 38 42 40 71 67 55 60 78 79 75
i261573|Kristensen|Thomas|Denmark|CB|186|14 74 55 26 50 58 75 78 52 76 1 3 2 24|73 30 29 30 24 24 26 77 80 38 60 73 77 74
i239368|Bakker|Mitchel|Holland|LB LM|179|18 73 75 62 69 71 70 78 73 66 -1 2 2 26|69 72 46 48 58 59 64 84 85 64 67 69 71 76
i271577|Sulemana|Ibrahim|Ghana|DM CM|179|20 73 72 65 65 70 71 72 76 82 1 3 2 23|61 58 51 55 70 58 56 74 64 76 67 75 73 80
i74574|Bernasconi|Lorenzo|Italy|LM LB|179|22 71 68 60 67 70 68 63 76 60 -1 3 3 22|58 72 40 50 52 65 66 71 61 58 67 66 73 70
i194894|Rossi|Francesco|Italy|GK|189|25 62 22 62 63 62 22 60 22 22 1 2 1 35|14 19 22 14 12 11 22 35 30 55 12 27 17 14 63 62 62 60 63`,
INT: `i224987|Provedel|Ivan|Italy|GK|189|1 83 44 80 82 86 42 83 44 28 1 2 1 32|23 21 13 22 20 17 13 65 56 38 53 22 23 27 81 80 86 83 82
i237383|Bastoni|Alessandro|Italy|CB|186|3 86 74 47 76 78 86 82 71 78 -1 2 2 27|84 75 41 55 48 40 64 88 82 64 84 85 85 83
i229237|Akanji|Manuel|Switzerland|CB|186|4 83 75 48 70 74 84 81 71 71 1 4 2 31|81 55 59 40 48 38 54 82 84 66 78 84 85 84
i203574|Stones|John|England|CB|186|5 82 54 58 74 74 83 71 55 47 1 4 3 32|83 63 37 52 61 54 62 82 79 62 79 83 83 79
i226268|Dimarco|Federico|Italy|LB LM|179|2 86 81 78 85 81 80 74 85 86 -1 2 3 28|73 91 83 73 80 74 89 81 65 84 84 83 80 81
i208128|Çalhanoğlu|Hakan|Turkey|DM CM|179|8 85 68 81 85 82 81 68 69 78 1 5 3 32|65 79 85 92 87 75 88 67 56 84 87 84 82 84
i224232|Barella|Nicolò|Italy|CM DM|179|23 87 77 78 84 86 81 72 77 92 1 4 3 29|62 81 67 74 79 76 82 70 56 91 86 83 85 89
i210406|Zieliński|Piotr|Poland|CM DM AM|179|6 82 77 77 81 83 70 63 78 80 1 4 3 32|52 73 65 69 83 74 80 66 55 78 83 72 75 62
i256632|Luis Henrique||Brazil|RB RM|179|10 77 90 74 72 78 70 76 85 78 1 3 3 24|68 75 52 63 74 74 67 85 78 71 66 65 74 67
i231478|Martínez|Lautaro|Argentina|ST|179|11 87 80 88 76 85 51 74 79 83 1 4 4 29|85 68 65 74 84 91 84 84 65 88 72 46 50 85
i228093|Thuram|Marcus|France|ST|179|9 85 86 83 75 81 50 81 85 76 1 4 3 29|84 76 58 70 79 85 73 94 84 78 70 47 48 75
i243311|Josep Martínez||Spain|GK|189|7 76 24 72 69 77 26 75 24 42 1 3 1 28|11 12 12 18 7 6 11 54 58 32 24 11 13 24 78 72 77 75 69
i192883|Mkhitaryan|Henrikh|Armenia|CM AM|179|13 81 69 77 81 82 72 72 69 74 1 5 4 37|68 76 69 72 74 78 83 72 66 72 81 74 72 82
i258648|Carlos Augusto||Brazil|LB CB LM|179|15 80 77 72 77 79 79 74 77 71 -1 2 3 27|76 79 74 52 77 68 76 85 72 75 74 78 81 80
i242434|Jones|Curtis|England|CM DM AM|179|16 80 71 74 79 81 73 72 68 78 1 4 4 25|55 76 51 60 73 75 79 68 69 73 80 74 78 74
i226851|Pavard|Benjamin|France|CB|186|17 80 75 66 75 70 81 78 71 77 1 3 2 30|84 75 51 51 68 60 66 87 76 71 80 81 82 80
i243702|Spence|Djed|England|LB RB|179|19 80 89 54 71 79 76 75 89 79 1 4 3 26|71 75 48 52 50 48 72 87 74 75 67 74 79 68
i276278|Sučić|Petar|Croatia|CM DM|179|21 78 73 71 77 81 64 78 73 86 1 4 3 22|64 73 70 67 70 73 67 78 76 78 77 64 65 71
i241736|Bisseck|Yann Aurel|Germany|CB|186|24 78 78 57 64 72 77 80 78 72 1 3 2 25|80 54 38 49 59 54 52 93 86 65 68 78 76 74
i259565|Bonny|Yoan|Côte d Ivoire|ST|179|27 78 87 76 73 78 33 75 81 72 1 3 4 22|74 68 59 69 74 78 75 88 80 80 68 27 27 64
i277327|Esposito|Francesco Pio|Italy|ST|179|12 77 59 78 71 73 38 75 58 63 1 3 3 21|78 66 77 74 71 82 75 84 86 68 66 27 45 61
i268534|Diouf|Andy|France|CM AM|179|14 76 77 71 72 78 67 75 77 74 -1 3 3 23|60 59 63 56 74 69 68 79 76 74 76 69 70 74
i278318|Stanković|Aleksandar|Serbia|DM CM|179|18 76 65 67 72 70 74 72 65 70 1 3 3 21|72 65 65 48 70 65 50 76 70 61 77 75 72 77
i264699|Asllani|Kristjan|Albania|DM CM|179|20 73 65 61 73 74 69 64 65 67 1 3 2 24|64 63 65 54 66 57 65 68 60 64 78 71 72 68
i219715|Di Gennaro|Raffaele|Italy|GK|189|22 68 41 67 62 69 43 65 41 40 1 2 1 32|16 12 18 24 9 15 14 55 51 35 21 23 18 22 71 67 69 65 62
i270341|Massolin|Yanis|France|CM DM|179|25 68 72 62 67 67 62 79 65 75 -1 3 3 23|68 67 50 51 65 61 64 80 84 62 66 61 65 69`,
MIL: `i215698|Maignan|Mike|France|GK|189|1 87 65 86 81 89 64 84 65 39 1 4 1 31|17 18 16 15 20 15 36 82 83 65 61 25 18 35 83 86 89 84 81
i270039|Diego Moreira||Belgium|RM LM RB LB|179|3 79 89 69 70 83 64 69 88 85 -1 3 4 22|50 75 49 60 68 71 74 72 62 86 61 70 66 65
i268804|Mario Gila||Spain|CB|186|4 81 85 53 68 75 81 79 82 85 1 4 2 26|80 64 48 38 56 48 64 88 74 74 69 80 79 84
i232756|Tomori|Fikayo|England|CB|186|5 80 85 40 63 68 80 80 84 76 1 4 2 28|79 64 40 27 45 33 42 91 79 74 65 78 85 86
i242664|Saelemaekers|Alexis|Belgium|RB RM|179|2 80 78 67 76 82 74 62 82 86 1 4 4 27|65 81 67 45 74 68 78 68 46 86 70 74 79 69
i177003|Modrić|Luka|Croatia|CM DM AM|179|14 85 65 75 87 86 73 59 74 74 1 4 4 40|55 86 78 83 84 68 85 62 48 89 88 79 74 65
i210008|Rabiot|Adrien|France|CM DM|179|6 85 81 79 81 81 78 85 80 91 -1 3 3 31|81 78 59 69 78 79 73 91 83 70 81 76 79 80
i245630|Fofana|Youssouf|France|CM AM|179|13 80 75 69 76 79 78 74 75 80 1 3 3 27|63 66 56 64 74 66 66 74 69 70 79 79 83 80
i241721|Rafael Leão||Portugal|LW LM ST AM|179|8 83 93 79 79 83 30 73 92 74 1 4 5 27|73 84 60 63 78 81 79 89 77 84 70 27 27 60
i256903|Gonçalo Ramos||Portugal|ST|179|11 80 72 79 65 76 47 79 73 78 1 4 2 25|83 58 51 77 68 82 64 89 79 72 63 45 45 78
i227796|Pulisic|Christian|United States|AM RW RM ST|179|10 83 87 83 81 84 47 60 87 70 1 5 4 27|50 84 75 80 82 85 84 66 51 90 75 42 45 70
i205812|Terracciano|Pietro|Italy|GK|189|7 76 40 74 72 78 41 78 40 33 1 2 1 36|15 13 12 22 11 11 12 62 60 48 21 16 11 21 76 74 78 78 72
i232411|Nkunku|Christopher|France|ST AM|179|9 80 75 83 79 82 41 56 76 56 1 3 4 28|69 79 78 85 79 84 81 74 61 82 78 40 38 40
i240277|Gabbia|Matteo|Italy|CB|186|15 80 55 35 59 66 82 81 55 85 1 3 2 26|82 41 28 42 41 22 47 82 78 56 70 81 81 84
i213666|Loftus-Cheek|Ruben|England|AM CM|179|16 79 80 76 77 79 76 79 80 61 1 4 4 30|82 75 57 56 75 76 70 95 88 75 78 78 75 75
i253473|Ricci|Samuele|Italy|CM DM|179|17 78 75 62 74 80 74 72 74 70 1 3 3 25|57 62 62 52 69 56 60 74 72 78 79 78 76 75
i237942|Estupiñán|Pervis|Ecuador|LB LM|179|19 78 73 57 76 78 74 65 74 69 -1 3 3 28|70 79 79 65 65 48 78 74 61 74 72 78 78 70
i245152|Giménez|Santiago|Mexico|ST|179|21 78 76 79 70 76 45 68 74 52 -1 4 3 25|78 64 52 81 75 79 72 77 72 75 68 51 39 78
i254840|Pavlović|Strahinja|Serbia|CB|186|23 78 72 50 60 70 76 86 66 89 -1 3 2 25|81 68 38 43 46 53 50 88 85 57 61 73 74 85
i246172|Chukwueze|Samuel|Nigeria|RM LM RW LW|179|24 78 87 73 73 82 36 57 88 62 -1 2 4 27|44 77 58 55 70 74 73 65 58 85 64 33 32 47
i257186|Jashari|Ardon|Switzerland|DM CM|179|27 76 75 67 75 73 72 76 75 72 -1 4 2 24|62 68 62 60 70 64 64 78 76 77 76 74 72 78
i265774|De Winter|Koni|Belgium|CB|186|12 75 73 40 60 67 76 77 73 75 1 3 2 24|76 59 34 50 45 30 51 87 79 62 68 72 79 72
i278237|Bartesaghi|Davide|Italy|LB LM|179|18 74 78 58 67 66 70 76 79 72 -1 2 2 20|70 75 65 43 62 55 75 83 77 62 62 68 71 75
i253177|Musah|Yunus|United States|CM DM|179|20 73 88 69 71 78 70 68 85 68 1 3 4 23|56 74 54 50 74 66 60 74 61 76 71 72 74 84
i271579|Terracciano|Filippo|Italy|CB LB RB|186|22 71 77 61 71 71 69 73 78 67 1 4 2 23|63 74 65 57 65 56 73 80 75 70 67 70 69 72
i72179|Torriani|Lorenzo|Italy|GK|189|25 62 22 56 66 65 20 62 22 26 1 4 1 21|10 10 10 17 6 5 12 43 48 32 45 16 10 16 59 56 65 62 66`,
SAS: `i233164|Murić|Arijanet|Kosovo|GK|189|1 74 44 71 75 76 45 73 44 29 1 2 1 27|10 13 11 18 14 12 24 66 71 38 58 18 17 24 72 71 76 73 75
i255561|Doig|Josh|Scotland|LB LM|179|3 73 76 62 66 69 68 67 72 78 -1 4 3 24|68 72 45 37 66 62 66 71 59 68 63 68 74 71
i262396|Idzes|Jay|Indonesia|CB|186|4 75 43 47 62 62 75 83 55 93 1 3 2 26|78 52 49 47 44 39 44 81 80 58 68 74 73 76
i275207|Leysen|Fedde|Belgium|CB|186|5 73 59 40 60 54 73 75 57 67 -1 3 2 23|70 57 37 51 32 42 34 75 78 46 67 72 76 75
i243497|Walukiewicz|Sebastian|Poland|RB RM|179|2 74 64 39 59 65 75 74 64 75 1 2 2 26|71 67 22 38 42 36 42 78 75 50 60 75 75 70
i242725|Thorstvedt|Kristian|Norway|CM DM|179|8 76 57 72 74 73 68 83 51 86 -1 4 3 27|72 68 67 62 74 70 72 78 85 63 76 71 69 77
i191202|Matić|Nemanja|Serbia|DM CM|179|6 77 30 66 74 72 76 76 31 59 -1 3 3 38|70 68 63 64 67 59 70 69 86 47 78 78 76 76
i264207|Koné|Ismaël|Canada|CM DM|179|10 75 75 66 70 76 67 71 70 84 1 4 3 24|52 59 58 44 74 64 74 66 68 70 73 69 69 64
i243593|Laurienté|Armand|France|LW LM|179|11 80 91 75 74 82 36 51 93 81 1 3 4 27|45 74 85 56 81 72 81 58 36 91 66 32 40 48
i235842|Pinamonti|Andrea|Italy|ST|179|9 75 64 77 59 72 29 67 63 79 1 3 3 27|77 50 54 78 72 78 65 76 62 68 52 20 33 60
i210935|Berardi|Domenico|Italy|RW RM|179|7 82 81 80 80 83 37 68 84 75 -1 3 4 32|64 81 79 86 79 80 84 74 57 88 77 38 33 85
i254502|Turati|Stefano|Italy|GK|189|13 74 37 71 69 76 35 72 37 30 1 2 1 24|13 11 13 17 7 10 11 56 54 46 33 12 15 28 78 71 76 72 69
i268462|Boloca|Daniel|Romania|CM DM|179|15 72 50 61 69 72 67 71 49 67 1 3 3 27|52 57 46 52 64 58 64 62 74 69 73 67 70 69
i269558|Domínguez|Benjamín|Argentina|LM LW|179|16 72 82 68 67 75 42 49 82 59 1 3 4 22|48 67 58 60 69 71 63 55 40 77 68 48 42 58
i265761|Volpato|Cristian|Australia|RW RM|179|17 72 69 70 68 73 39 59 65 58 -1 3 4 22|53 65 56 57 74 69 68 63 64 56 66 38 39 48
i256856|Candé|Fali|Guinea-Bissau|CB LB LM|186|19 71 78 56 65 67 70 73 77 70 -1 2 2 28|70 60 71 44 59 52 69 81 74 71 57 69 70 71
i241628|Pierini|Nicholas|Italy|ST RM LM AM|179|21 71 90 69 64 76 43 59 92 66 1 3 3 28|62 61 64 58 65 70 68 77 57 84 60 38 53 51
i264683|Ciervo|Riccardo|Italy|RM RB RW|179|23 70 80 62 64 70 54 68 82 84 1 3 3 24|56 68 61 54 66 58 70 75 67 71 59 52 59 50
i257164|Ghion|Andrea|Italy|CM DM|179|24 70 66 56 69 72 66 64 68 73 1 2 2 26|59 65 46 50 62 54 50 64 58 83 70 71 66 68
i262474|Odenthal|Cas|Holland|CB|186|27 70 60 36 52 58 70 75 50 67 1 3 2 25|68 50 32 50 38 25 35 74 82 63 59 71 72 67
i75085|Adžić|Vasilije|Montenegro|AM CM|179|12 69 60 68 67 72 59 57 59 34 1 3 3 20|62 58 66 71 76 60 71 67 67 60 66 50 68 60
i258507|Rafael Obrador||Spain|LB LM|179|14 69 79 43 61 63 65 61 77 65 -1 2 3 22|58 64 34 43 54 30 58 69 57 64 60 64 67 62
i274702|Lipani|Luca|Italy|CM DM|179|18 69 46 55 66 68 67 64 43 57 1 3 2 21|60 54 45 50 65 48 54 61 66 58 71 69 69 66
i243527|Caligara|Fabrizio|Italy|CM AM|179|20 67 59 59 64 69 65 68 60 72 -1 2 2 26|60 59 65 45 68 52 58 67 66 79 64 65 67 66
i257104|Bowie|Kieron|Scotland|ST|179|22 67 69 66 58 63 41 80 66 69 -1 3 2 23|65 60 37 60 59 66 60 80 86 61 57 45 37 79
i253003|Russo|Alessandro|Italy|GK|189|25 64 29 62 57 64 31 61 29 17 1 1 1 25|11 14 12 11 8 5 13 55 63 32 25 14 14 26 68 62 64 61 57`,
MON: `i237127|Thiam|Demba|Senegal|GK|189|1 72 64 72 70 76 62 69 64 40 1 1 1 28|13 8 9 10 6 6 13 69 62 60 22 6 15 16 70 72 76 69 70
i240020|Ricardo Mangas||Portugal|LB LM|179|3 73 75 66 67 73 67 75 74 83 -1 3 3 28|66 74 51 53 57 70 62 76 70 80 64 68 67 77
i257000|Carboni|Andrea|Italy|CB|186|4 71 49 38 57 62 74 68 52 75 -1 2 2 25|69 61 39 42 42 30 40 66 64 56 56 74 74 70
i237612|Delli Carri|Filippo|Italy|CB|186|5 70 41 37 46 49 70 81 39 74 -1 3 2 27|68 33 28 29 41 29 28 72 87 44 48 71 69 76
i237003|Birindelli|Samuele|Italy|RB CB RM|179|2 75 87 55 66 73 69 61 83 86 1 4 3 27|62 68 53 56 57 50 63 67 46 83 69 71 68 64
i233396|Touré|Idrissa|Germany|RM RB|179|8 71 69 62 68 71 62 78 71 83 1 3 3 28|70 68 57 45 58 64 58 81 78 78 62 62 64 69
i239613|Pessina|Matteo|Italy|CM DM|179|6 76 67 70 74 75 73 74 64 80 -1 3 3 29|63 67 60 65 69 70 76 72 73 70 76 75 75 70
i251988|Colpani|Andrea|Italy|AM CM|179|10 76 76 75 75 76 66 63 72 72 -1 3 3 27|69 72 73 70 76 75 79 72 60 75 74 65 71 58
i219812|Ciurria|Patrick|Italy|AM RM CM RW|179|11 72 79 71 72 73 58 52 79 75 -1 4 3 31|58 74 70 66 74 69 76 59 40 82 68 58 62 52
i237715|Cutrone|Patrick|Italy|ST AM|179|9 74 74 75 65 72 34 72 73 67 1 3 3 28|70 58 50 74 72 76 72 80 76 66 56 26 30 65
i234147|Dany Mota||Portugal|ST AM|179|7 74 77 73 66 74 33 65 75 75 1 3 3 28|71 54 51 71 71 74 73 78 66 74 59 26 33 45
i268875|Pizzignacco|Semuel|Italy|GK|189|13 67 36 64 66 70 34 62 36 20 1 3 1 24|20 30 25 35 20 11 31 61 65 42 42 15 21 25 68 64 70 62 66
i215785|Baldé|Keita|Senegal|ST AM|179|15 71 82 69 69 74 30 71 84 69 1 4 4 31|70 69 58 60 72 68 67 84 74 77 64 30 29 65
i72337|Gustavo Varela||Portugal|ST|179|16 68 67 69 51 67 23 62 68 63 1 4 3 21|64 40 40 73 65 72 44 74 73 63 50 20 16 32
i278305|Lucchesi|Lorenzo|Italy|CB|186|17 68 55 35 47 55 68 75 56 71 -1 3 2 23|71 42 30 36 33 35 23 79 79 47 58 69 68 69
i70471|Akinsanmiro|Ebenezer|Nigeria|CM DM|179|19 67 73 67 67 68 61 66 72 69 1 3 2 21|64 66 61 65 67 66 70 72 62 70 64 61 61 69
i264372|Galazzi|Nicolas|Italy|AM CM|179|21 67 75 67 65 69 42 59 77 61 -1 3 3 25|55 65 55 62 60 69 62 71 61 73 64 45 39 50
i248199|Antov|Valentin|Bulgaria|CB|186|23 67 55 38 49 59 67 66 48 60 1 3 2 25|68 28 42 46 44 22 32 65 67 63 56 65 72 70
i71805|Colombo|Leonardo|Italy|CM DM|179|24 65 69 53 59 65 64 67 70 70 1 3 3 21|58 50 42 45 60 52 40 68 66 55 61 68 65 65
i78184|Robinson|Jay|England|AM ST RM RW|179|27 65 75 65 59 68 28 54 77 61 1 4 3 19|59 58 55 60 63 66 59 66 52 78 52 27 30 49
i268437|Forson|Omari|England|RM RW|179|12 65 72 60 63 69 31 48 74 36 -1 4 3 22|35 65 47 52 58 58 68 54 57 80 61 31 34 40
i80893|Bakoune|Adam|Italy|RB RM|179|14 65 64 40 50 58 63 63 69 64 1 3 2 20|59 61 34 40 29 48 39 68 64 48 42 65 65 58
i75256|Martins|Kevin|Italy|RM RW|179|18 62 85 54 53 66 33 53 84 51 1 3 3 21|40 54 46 51 51 56 59 61 58 78 48 33 33 42
i74926|Kouadio|Eddy|Italy|CB|186|20 62 61 30 41 49 63 61 59 56 1 3 2 20|61 29 35 45 25 24 30 66 65 56 42 60 67 58`,
VEN: `i215363|Montipò|Lorenzo|Italy|GK|189|1 76 40 72 70 79 42 74 40 35 1 3 1 30|17 15 15 29 14 20 17 60 55 46 33 18 21 31 74 72 79 74 70
i276820|Moreno|Matías|Argentina|CB|186|4 73 54 31 51 55 73 75 55 66 1 2 2 22|75 29 34 44 24 25 26 79 80 59 60 73 73 75
i247497|Bella-Kotchap|Armel|Germany|CB|186|5 72 68 26 53 53 72 76 58 56 1 4 2 24|74 42 22 33 20 20 22 76 89 55 65 74 72 66
i235800|Šverko|Marin|Croatia|CB|186|24 70 66 39 55 61 68 78 64 73 -1 3 2 28|67 54 39 38 42 30 52 80 85 62 59 67 71 66
i247832|Thierry Correia||Portugal|RB LB RM LM|179|2 74 89 50 68 72 69 69 88 71 1 4 3 27|58 71 42 46 54 43 71 77 67 74 60 70 72 70
i245275|Bašić|Toma|Croatia|CM AM|179|10 75 40 71 76 74 74 75 44 68 1 3 3 29|77 72 77 51 79 65 77 77 79 66 74 77 76 71
i242332|Busio|Gianluca|United States|CM DM|179|6 75 75 68 72 77 67 59 79 89 1 4 3 24|61 60 66 60 75 67 73 62 40 90 74 71 69 68
i236760|Kike Pérez||Spain|CM DM|179|15 75 55 65 72 75 64 71 62 82 -1 3 3 29|61 58 65 45 74 66 74 69 70 77 75 69 65 59
i271856|Hainaut|Antoine|France|RB RM|179|11 71 65 56 64 67 70 68 69 67 1 2 2 24|59 62 40 46 57 51 61 69 67 61 62 74 72 69
i277565|Rrahmani|Albion|Kosovo|ST|179|9 77 74 78 65 74 34 74 72 75 1 4 2 26|74 50 57 74 72 82 68 83 77 75 63 29 32 64
i266256|Adams|Akor Jerome|Nigeria|ST|179|7 75 76 76 60 70 30 78 75 73 1 3 3 26|76 48 54 78 74 76 64 90 85 67 54 24 25 66
i269271|Stanković|Filip|Serbia|GK|189|13 74 58 74 74 75 50 71 58 24 1 3 1 24|10 11 11 19 8 6 11 61 51 42 25 11 13 24 72 74 75 71 74
i244634|Sohm|Simon|Switzerland|CM DM|179|16 74 73 70 71 73 71 78 75 72 1 3 3 25|72 65 50 50 71 69 56 87 82 73 71 72 72 75
i242755|Yeboah|John|Ecuador|ST AM|179|17 73 92 70 67 79 30 54 91 84 -1 3 4 26|65 66 50 58 66 74 65 68 42 92 63 22 33 42
i259107|Adorante|Andrea|Italy|ST|179|19 73 72 72 58 71 39 77 73 85 1 4 2 26|74 52 51 70 66 75 62 83 75 68 51 25 34 70
i208535|Duncan|Alfred|Ghana|DM CM|179|21 72 67 62 70 73 69 73 69 63 -1 3 3 33|69 69 59 48 72 50 64 76 73 74 70 71 68 85
i239418|Lauberbach|Lion|Germany|ST|179|23 70 80 65 59 68 40 79 70 64 1 4 3 28|68 59 45 52 57 68 53 84 91 68 48 27 43 65
i277214|Schingtienne|Joël Marcel|Belgium|CB|186|27 70 53 29 50 52 70 80 52 83 1 3 2 24|68 35 28 42 20 24 24 75 83 52 57 70 70 71
i275087|Sagrado|Richie|Belgium|LB CM|179|3 69 81 55 59 68 63 68 81 73 1 3 2 22|62 67 32 45 50 58 51 78 68 83 54 66 62 60
i210384|Haps|Ridgeciano|Suriname|LB LM CM LW|179|8 69 82 63 66 69 62 65 79 71 -1 3 3 33|62 74 47 50 63 63 70 74 60 85 60 65 60 68
i254928|Franjić|Bartol|Croatia|CB|186|12 69 70 51 66 62 68 73 74 67 -1 3 2 26|70 65 56 58 53 45 51 81 76 61 68 71 66 72
i79093|Dagasso|Matteo|Italy|CM AM|179|14 69 63 60 66 74 55 56 70 59 -1 2 2 22|52 52 62 58 68 52 67 58 53 77 69 62 62 58
i234894|Bohinen|Emil|Norway|CM DM|179|18 68 55 62 68 67 66 70 61 66 -1 3 3 27|56 63 64 65 64 60 68 68 72 71 69 67 68 70
i263657|Helgason|Þórir Jóhann|Iceland|CM AM|179|20 68 63 64 68 68 53 63 63 60 1 3 2 25|42 62 58 41 63 63 64 57 70 62 67 58 59 52
i275067|Lamine Fanne||Spain|DM CM|179|22 67 78 42 58 64 66 72 77 59 1 3 2 22|62 44 40 40 42 40 46 80 75 68 63 67 66 78
i230636|Grandi|Matteo|Italy|GK|189|25 60 44 60 59 56 45 61 44 40 1 3 1 33|20 17 13 23 12 15 18 55 54 33 19 25 13 27 58 60 56 61 59`,
FRO: `i276839|Desplanches|Sebastiano|Italy|GK|189|1 72 21 69 70 74 26 70 21 22 1 3 1 23|15 12 15 22 6 7 15 58 68 60 28 20 24 30 74 69 74 70 70
i237669|Zerbin|Alessio|Italy|RM LM RB LB|179|3 72 72 67 70 73 69 64 71 72 1 3 3 27|57 76 53 58 72 68 72 70 67 71 62 65 75 45
i228336|Grillitsch|Florian|Austria|CM CB DM|179|4 77 59 61 75 74 73 72 47 76 1 3 3 31|70 68 66 54 60 60 50 70 76 68 81 73 75 58
i74536|Bracaglia|Gabriele|Italy|LB CB LM|179|5 70 69 41 54 57 70 73 67 77 -1 3 2 23|72 53 30 40 40 39 39 79 71 46 57 68 72 70
i211856|Akpoguma|Kevin|Nigeria|CB RB|186|2 73 74 48 59 69 73 74 75 64 1 4 3 31|73 65 27 48 38 45 40 78 80 54 62 72 75 69
i268751|Koutsoupias|Ilias|Greece|CM AM|179|8 70 64 62 66 69 63 73 65 78 1 3 2 25|59 59 43 45 68 59 59 71 73 59 71 65 67 67
i251769|Calò|Giacomo|Italy|DM CM|179|6 73 70 56 72 73 66 77 70 92 1 3 3 29|61 66 68 65 63 49 72 73 71 60 74 67 66 75
i70163|Hasa|Luis|Albania|CM DM|179|10 69 75 63 65 74 56 55 76 69 1 3 2 22|50 59 62 51 69 59 60 55 43 78 67 65 58 65
i239701|Schmid|Romano|Austria|AM LM CM LW|179|11 78 81 66 78 83 56 58 78 88 1 3 3 26|39 81 65 49 72 62 75 55 49 88 72 64 57 44
i269182|Raimondo|Antonio|Italy|ST|179|9 70 68 70 60 71 32 69 64 67 -1 3 3 22|66 57 48 68 61 74 54 73 72 70 58 33 38 61
i279877|Ghedjemis|Farès|Algeria|RW RM|179|7 72 77 70 66 73 33 53 78 75 -1 3 3 23|52 66 45 67 66 71 53 60 46 75 53 30 42 42
i276725|Palmisani|Lorenzo|Italy|GK|189|13 69 23 66 66 70 25 69 23 18 1 3 1 22|13 11 14 11 6 9 14 53 58 30 20 14 18 19 66 66 70 69 66
i270502|Oyono|Anthony|Gabon|RB RM|179|15 70 73 38 59 65 66 68 71 81 1 3 2 25|61 62 39 39 45 33 59 71 63 65 58 68 66 65
i270064|Monterisi|Ilario|Italy|CB|186|16 70 49 33 50 51 69 78 42 72 1 3 2 24|70 45 32 34 26 29 39 72 84 33 52 72 68 74
i276422|Kvernadze|Giorgi|Georgia|LW LM|179|17 69 80 65 64 70 35 67 79 61 1 3 3 23|58 65 52 55 65 65 62 78 74 74 59 30 40 52
i276632|El Azzouzi|Anouar|Morocco|DM CM|179|19 69 63 45 61 64 64 77 60 86 1 3 2 25|70 38 32 50 45 37 52 74 74 60 68 62 69 73
i74520|Calvani|Gabriele|Italy|CB|186|21 69 58 34 49 53 70 74 54 80 1 3 2 22|68 40 33 50 24 30 35 71 73 48 55 69 69 72
i266304|Cittadini|Giorgio|Italy|CB|186|23 69 40 30 44 50 70 67 41 52 1 3 2 24|69 33 34 30 30 22 37 67 74 34 42 69 75 66
i252573|Terzić|Aleksa|Serbia|LB LM|179|24 68 78 46 62 67 64 64 80 67 -1 2 3 27|58 70 43 49 45 46 51 72 60 70 53 63 66 69
i270131|Corrado|Niccolò|Italy|LB LM|179|27 68 71 50 66 69 65 51 71 62 -1 3 3 26|53 66 28 36 53 53 66 53 41 79 67 66 70 61
i276485|Masini|Patrizio|Italy|DM CM|179|12 68 62 56 62 67 67 54 61 63 1 3 2 25|59 50 50 48 60 50 46 52 44 64 66 68 69 67
i74533|Cichella|Matteo|Italy|CM DM|179|14 68 57 59 65 69 61 54 62 80 1 3 2 20|56 59 42 40 66 59 55 50 39 64 68 65 65 58
i274197|Gelli|Francesco|Italy|CM AM|179|18 68 60 60 66 73 54 48 65 69 1 3 2 29|48 58 40 52 62 59 58 45 37 82 70 59 58 50
i253120|Kone|Ben Lhassine|Côte d Ivoire|CM DM|179|20 67 80 62 65 72 60 62 85 66 -1 3 3 26|58 62 50 62 61 59 60 72 56 88 68 62 65 67
i225037|Pisseri|Matteo|Italy|GK|189|22 65 48 66 67 63 49 65 48 32 1 2 1 34|16 18 11 21 17 11 18 60 57 30 21 19 19 45 64 66 63 65 67
i278350|Fini|Seydou|Italy|RM RW|179|25 65 80 57 56 68 31 64 83 59 1 3 3 20|50 59 32 61 45 61 49 72 66 77 48 30 28 61`,
RBL: `i242879|Vandevoordt|Maarten|Belgium|GK|189|1 78 55 77 82 78 55 76 55 38 1 3 1 24|16 23 8 15 5 7 15 68 62 55 66 14 10 16 80 77 78 76 82
i262138|Lukeba|Castello|France|CB LB|186|3 81 79 43 70 74 82 76 75 69 -1 2 2 23|82 60 26 39 38 41 55 88 78 70 77 80 86 78
i204638|Orbán|Willi|Hungary|CB|186|4 83 54 40 56 56 86 83 40 74 1 3 2 33|86 39 32 41 29 44 28 86 85 46 68 83 87 86
i262042|Estève|Maxime|France|CB|186|5 76 74 40 57 63 76 79 71 77 -1 3 2 24|72 53 32 38 32 35 45 84 80 44 59 74 77 78
i240709|Baku|Ridle|Germany|RB RM RW CM|179|2 79 83 72 75 80 75 76 84 83 1 4 3 28|50 78 48 60 73 71 79 75 74 78 72 77 79 74
i228579|Henrichs|Benjamin|Germany|RB RM LB CM|179|8 78 68 54 75 76 77 70 68 65 1 4 3 29|66 79 60 59 51 50 74 74 72 67 71 76 79 70
i257876|Seiwald|Nicolas|Austria|DM CM CB|179|6 81 78 62 77 74 80 79 74 86 1 3 2 25|65 75 60 54 66 58 74 77 74 76 81 87 83 81
i262863|Nusa|Antonio|Norway|LW LM AM CM|179|10 78 85 73 70 85 42 64 88 77 1 3 5 21|45 68 58 54 69 73 75 68 59 91 63 35 47 57
i236703|Raum|David|Germany|LB LM LW|179|11 83 83 62 82 81 76 79 84 85 -1 2 3 28|64 91 78 49 66 59 88 82 77 77 77 77 76 76
i242187|Baumgartner|Christoph|Austria|AM CM ST DM|179|9 82 73 79 77 83 57 68 81 87 1 3 4 27|75 70 52 62 71 85 72 78 57 80 79 49 60 67
i272612|Gruda|Brajan|Germany|AM RM CM RW|179|7 77 83 72 74 82 32 64 82 70 -1 3 4 22|51 73 65 65 72 68 77 70 62 86 74 33 30 62
i185427|Nyland|Ørjan|Norway|GK|189|13 74 45 73 75 74 45 73 45 33 1 4 1 35|13 12 14 25 13 11 13 66 70 45 35 21 11 26 73 73 74 73 75
i73398|Rômulo||Brazil|ST AM|179|15 78 72 78 69 77 37 81 68 85 1 3 3 24|81 54 70 74 69 82 72 88 84 77 60 30 33 69
i257919|Reitz|Rocco|Germany|CM DM|179|16 77 72 70 74 78 77 72 75 90 1 4 3 24|68 68 53 61 68 73 72 72 58 82 77 86 77 84
i276602|Ouédraogo|Assan|Germany|CM AM DM|179|17 76 82 72 76 82 59 71 78 68 1 4 4 20|68 70 58 55 80 66 67 82 77 83 74 60 59 55
i269859|Vermeeren|Arthur|Belgium|CM DM|179|19 76 66 55 78 77 66 66 72 76 1 4 3 21|54 69 48 60 63 48 71 66 61 79 79 74 64 65
i265450|Bakayoko|Johan|Belgium|RW RM|179|21 76 80 72 69 80 33 63 85 70 -1 3 4 23|58 71 57 59 74 72 77 69 68 86 58 33 35 40
i277689|Harder|Conrad|Denmark|ST|179|23 75 79 76 66 72 30 81 74 82 -1 3 3 21|76 64 55 63 79 75 73 81 81 72 59 25 22 78
i222331|Klostermann|Lukas|Germany|CB RB|186|24 75 76 49 62 67 75 72 75 62 1 3 2 30|74 68 22 32 31 55 47 85 78 62 60 77 75 68
i263193|Bitshiabu|El Chadaille|France|CB|186|27 75 67 36 60 56 74 79 55 55 -1 3 2 21|76 47 30 38 23 26 51 85 92 44 67 71 76 73
i276216|Banzuzi|Ezechiel|Holland|CM DM AM|179|12 73 69 63 69 71 66 74 67 74 1 3 2 21|72 60 42 46 65 60 55 79 74 58 74 66 69 72
i277887|Finkgräfe|Max|Germany|LB LM CM|179|14 72 75 54 67 75 67 68 75 68 -1 3 3 22|57 73 75 38 58 50 72 71 67 77 55 70 72 72
i79107|Maksimović|Andrija|Serbia|RW AM CM RM|179|18 71 70 70 72 70 37 58 70 67 -1 3 4 19|40 73 71 71 70 72 73 58 65 71 68 42 31 31
i278061|Gomis|Tidiam|France|LM RM ST LW|179|20 71 82 63 62 73 33 58 81 66 1 3 4 20|35 65 42 59 55 64 64 59 57 78 53 31 35 50
i222546|Zingerle|Leopold|Germany|GK|189|22 69 38 66 66 71 42 68 38 34 1 3 1 32|10 11 12 15 6 7 11 53 54 38 13 11 9 21 70 66 71 68 66
i72250|Koné|Abdoul|France|CB RB|186|25 69 82 43 56 59 67 78 74 72 1 3 2 21|73 59 38 44 41 42 45 89 84 59 53 64 71 67`,
HSV: `i212197|Heuer Fernandes|Daniel|Portugal|GK|189|1 79 42 77 84 80 41 79 42 40 1 4 1 33|10 8 12 19 9 11 13 66 72 38 56 15 15 23 79 77 80 79 84
i232839|Muheim|Miro|Switzerland|LB LM|179|3 75 77 66 73 73 71 73 76 84 -1 3 3 28|59 74 73 56 72 62 74 73 68 72 72 70 74 70
i242663|Bornauw|Sebastiaan|Belgium|CB|186|4 75 64 45 61 57 75 73 64 53 1 3 2 27|80 57 42 34 40 44 41 85 80 48 72 73 74 77
i236947|Torunarigha|Jordan|Nigeria|CB|186|5 74 79 39 60 63 73 81 78 72 -1 2 2 29|76 56 25 66 25 42 34 86 89 65 71 73 73 72
i246885|Capaldo|Nicolás|Argentina|CB DM RB RM|186|2 75 82 68 68 73 75 77 80 78 1 2 3 27|59 63 55 60 67 68 65 77 72 82 70 82 75 87
i241928|Sambi Lokonga|Albert|Belgium|CM DM|179|8 77 67 67 75 77 70 72 65 77 1 3 3 26|74 68 68 44 66 68 71 83 68 71 78 72 75 73
i276119|Remberg|Nicolai|Germany|DM CM|179|6 75 66 59 65 71 74 85 68 86 1 3 2 26|71 59 39 39 64 55 44 91 84 66 70 74 75 86
i224970|Dompé|Jean-Luc|France|LW LM|179|10 74 81 71 72 78 38 54 83 69 1 3 4 31|36 75 75 57 70 70 80 57 50 88 67 39 44 42
i256949|Grønbæk|Albert|Denmark|AM CM LM DM|179|11 73 73 67 72 76 62 66 76 67 1 3 4 25|55 69 62 56 64 70 70 71 65 85 71 64 64 68
i255000|Moffi|Terem|Nigeria|ST RW RM|179|9 73 81 72 54 68 25 72 80 53 -1 3 2 27|73 50 55 65 68 72 59 91 85 55 42 16 24 57
i266272|Adeline|Martin|France|CM AM ST|179|7 73 69 67 70 73 62 66 68 84 1 4 3 22|47 65 48 57 68 70 59 59 59 70 72 59 68 62
i257568|Tangvik|Sander|Norway|GK|189|13 71 56 68 68 70 57 70 56 26 1 2 1 23|12 16 16 18 12 12 15 66 61 49 35 15 15 23 73 68 70 70 68
i263602|Nadir|Bilal|Morocco|CM AM|179|15 73 56 64 69 75 61 66 59 69 -1 3 3 22|53 54 55 58 67 62 65 61 63 69 74 65 67 71
i269962|Elfadli|Daniel|Libya|CB DM CM|186|16 72 64 52 61 61 73 76 63 75 1 3 2 29|64 57 49 48 48 53 50 75 77 58 69 75 72 74
i251961|Philippe|Rayan|France|ST RW AM RM|179|17 72 85 70 58 73 22 66 84 81 -1 2 3 25|65 55 39 72 63 73 51 79 67 74 45 20 17 39
i256854|Omari|Warmed|Comoros|CB|186|19 72 73 34 57 61 72 74 70 68 1 3 2 26|73 44 32 41 33 25 44 82 77 53 62 72 73 71
i207791|Poulsen|Yussuf|Denmark|ST|179|21 71 65 67 66 69 58 76 65 65 1 3 3 32|80 66 42 58 55 70 69 86 78 64 53 54 59 80
i234640|Jatta|Bakery|Gambia|RM RW RB|179|23 70 84 66 66 66 47 73 83 72 1 3 3 28|58 70 49 61 63 67 64 81 77 67 58 39 58 62
i279490|Amoako|Kofi Jeremy|Germany|DM CM|179|24 69 72 49 60 70 67 68 72 72 1 3 2 21|61 45 48 48 50 44 47 72 66 74 64 65 70 68
i243904|Pherai|Immanuël|Suriname|AM CM DM|179|27 69 81 58 65 73 38 50 78 61 1 3 4 25|42 57 53 50 58 61 64 56 50 88 65 51 29 34
i263056|Sahiti|Emir|Kosovo|RW RM|179|12 68 72 65 66 72 41 63 76 66 1 4 3 27|52 66 62 59 61 65 70 65 56 84 64 34 42 78
i241202|Daka|Patson|Zambia|ST|179|14 68 86 66 58 69 26 64 84 65 1 3 3 27|62 51 54 69 64 66 63 77 62 76 60 20 28 63
i279213|Stange|Otto|Germany|ST LW|179|18 66 76 66 53 66 22 64 73 66 1 3 3 19|62 50 39 66 64 68 55 73 67 68 46 14 20 53
i72319|Røssing-Lelesiit|Alexander|Norway|LW RM LM RW|179|20 63 75 55 55 67 23 44 76 57 1 3 4 19|32 60 37 53 48 59 54 42 37 74 50 17 22 44
i76979|Agyekum|Joel|Germany|CB|186|22 60 54 29 46 39 62 64 62 64 -1 3 2 21|60 42 30 28 26 25 34 67 65 43 50 62 62 61
i77589|Dickes|Fernando|Germany|GK|189|25 57 35 56 55 59 34 52 35 25 -1 3 1 18|12 20 13 18 7 7 18 52 56 41 28 12 10 30 60 56 59 52 55`,
KOE: `i224041|Schwäbe|Marvin|Germany|GK|189|1 78 49 74 77 81 47 78 49 36 1 3 1 31|15 21 9 28 17 15 20 68 70 45 49 17 16 28 76 74 81 78 77
i233965|Castro-Montes|Alessio|Belgium|RM LM RB LB|179|3 74 69 69 74 74 70 69 72 76 1 4 3 29|66 79 70 66 70 69 70 73 64 74 71 71 71 70
i75577|Simpson-Pusey|Jahmai|England|CB|186|4 72 67 28 59 65 72 70 66 61 1 3 2 20|67 33 29 36 25 23 37 75 74 59 73 70 74 68
i234727|Hübers|Timo|Germany|CB|186|5 72 61 40 56 57 72 70 66 53 1 3 2 30|74 42 39 40 40 34 38 81 76 60 65 73 73 72
i254638|Sebulonsen|Sebastian|Norway|RB RM CB|179|2 74 83 66 65 69 70 77 82 86 1 2 2 26|64 62 50 51 65 64 61 83 76 69 66 70 72 69
i225126|Skhiri|Ellyes|Tunisia|DM CM|179|6 76 62 72 71 74 75 74 65 83 1 3 3 31|75 67 55 58 72 74 72 76 69 74 75 77 76 75
i251392|Krauß|Tom|Germany|DM CM|179|10 74 74 65 65 71 72 78 74 78 1 3 2 25|64 51 47 69 71 59 50 78 75 69 70 71 76 84
i71178|El Mala|Saïd|Germany|LM ST LW AM|179|8 78 89 78 68 84 41 67 87 65 1 3 4 20|49 66 54 58 78 79 75 81 72 86 62 39 37 51
i252021|Dallinga|Thijs|Holland|ST AM|179|7 75 67 74 67 72 38 64 64 64 1 4 2 26|75 60 51 69 71 76 65 78 71 53 58 39 34 42
i254660|Thielmann|Jan|Germany|RM RW RB|179|21 72 78 69 66 72 55 67 80 82 1 3 3 24|60 65 44 55 69 69 67 72 58 75 63 61 45 71
i235360|Ache|Ragnar|Germany|ST|179|9 76 77 75 53 68 29 78 78 70 1 3 3 28|82 41 40 63 64 77 47 87 85 67 47 17 19 68
i186148|Zieler|Ron-Robert|Germany|GK|189|13 73 46 70 69 73 48 76 46 32 1 3 1 37|13 15 10 24 14 10 11 60 55 43 22 21 12 32 71 70 73 76 69
i246814|Jóhannesson|Ísak Bergmann|Iceland|CM AM DM|179|15 74 72 64 74 74 63 71 72 86 -1 3 3 23|45 68 68 66 65 60 73 63 63 73 74 65 63 73
i244390|Bülter|Marius|Germany|ST LM LW AM|179|16 74 70 77 67 70 48 76 69 76 1 3 3 33|64 72 47 70 70 78 69 76 77 67 64 38 53 73
i247124|Mensah|Gideon|Ghana|LB LM|179|17 74 76 57 65 72 69 67 77 79 -1 2 3 28|63 71 49 46 54 54 67 71 56 72 63 74 70 76
i220085|Waldschmidt|Luca|Germany|AM ST RM CM|179|11 73 70 78 68 74 29 59 73 67 -1 2 3 30|56 64 63 83 78 75 75 68 61 76 65 28 19 44
i242997|Maina|Linton|Germany|LM ST LW AM|179|19 73 87 62 66 73 30 56 88 77 1 4 3 27|44 69 50 47 50 69 66 59 48 85 62 31 28 51
i258412|Schmied|Joël|Switzerland|CB|186|23 72 72 33 43 43 73 73 64 61 1 2 2 27|76 26 30 35 19 36 25 84 79 56 52 68 76 71
i259442|van den Berg|Rav|Holland|CB|186|24 71 71 35 52 61 71 71 67 68 1 3 2 22|67 30 26 46 30 31 33 77 76 53 63 71 71 61
i258464|Lochoshvili|Luka|Georgia|CB|186|27 71 46 28 40 49 71 82 48 72 -1 2 2 28|70 26 24 31 24 22 23 76 89 36 50 69 72 78
i73956|Pauli|Julian|Germany|CB|186|12 68 66 26 51 50 68 70 68 65 1 3 2 21|61 35 30 35 25 20 25 74 75 54 60 68 70 61
i276735|Rondić|Imad|Bosnia and Herzegovina|ST|179|14 66 58 65 47 61 28 72 61 61 -1 3 2 27|70 28 35 70 54 68 42 77 79 54 38 19 25 65
i80236|Okon-Engstler|Paul|Australia|DM CM|179|18 65 64 39 58 58 60 63 61 63 -1 2 2 21|44 43 41 44 34 35 38 55 64 59 67 63 60 63
i273931|Bakatukanda|Elias|Congo DR|CB|186|20 65 59 25 41 41 65 64 61 36 1 4 2 22|69 29 24 34 22 17 29 76 77 49 43 64 67 63
i83078|Niang|Youssoupha|Germany|RW ST RM|179|22 64 80 61 57 66 28 54 80 50 1 3 3 20|55 59 41 69 48 65 55 71 60 71 55 19 31 42
i82672|James|Martin|France|GK|189|25 61 31 55 62 65 35 58 31 32 1 3 1 18|13 10 11 16 9 7 13 55 60 45 20 7 11 15 60 55 65 58 62`,
FCB: `i167495|Neuer|Manuel|Germany|GK|189|1 81 29 80 87 78 31 82 29 43 1 4 1 40|25 15 11 49 16 13 14 71 80 51 65 30 10 29 80 80 78 82 87
i225375|Laimer|Konrad|Austria|RB LB DM RM|179|3 85 86 69 78 77 81 77 84 84 1 3 3 29|68 79 47 54 68 69 70 79 69 76 78 82 79 88
i229558|Upamecano|Dayot|France|CB|186|4 87 80 45 65 75 86 83 76 73 1 3 3 27|83 48 28 39 42 39 36 84 86 66 78 89 84 89
i213331|Tah|Jonathan|Germany|CB|186|5 87 62 38 60 63 87 86 53 76 1 3 2 30|89 39 27 34 26 32 37 86 91 49 68 84 88 85
i212622|Kimmich|Joshua|Germany|DM CM RB|179|6 88 71 73 90 84 81 79 74 92 1 4 3 31|72 92 79 71 78 68 85 77 69 83 93 85 82 88
i259480|Saibari|Ismael|Morocco|AM CM ST DM|179|2 83 83 78 77 83 55 82 81 90 1 4 4 25|67 72 59 57 77 78 76 85 84 76 72 57 53 67
i275298|Pavlović|Aleksandar|Germany|DM CM|179|8 83 66 68 82 82 79 79 65 85 1 4 3 22|73 77 68 50 75 66 77 79 77 75 82 79 78 75
i241084|Díaz|Luis|Colombia|LM LW ST|179|10 88 82 82 83 87 44 74 87 84 1 3 4 29|66 85 58 63 81 83 77 79 69 88 83 38 41 75
i256790|Musiala|Jamal|Germany|AM LM LW|179|11 87 79 81 79 90 62 65 84 73 1 4 5 23|75 70 59 61 78 84 75 80 61 94 79 64 61 59
i247827|Olise|Michael|France|RM RW AM|179|17 90 83 82 89 91 47 69 85 86 -1 3 5 24|43 86 81 72 83 85 87 61 62 91 84 50 54 66
i202126|Kane|Harry|England|ST|179|9 90 62 94 83 82 49 83 63 76 1 4 3 33|89 80 69 93 91 96 82 87 87 67 82 42 44 82
i263887|Urbig|Jonas|Germany|GK|189|7 79 31 76 85 79 32 77 31 24 1 4 1 23|13 10 12 15 17 5 12 55 51 39 61 14 14 27 79 76 79 77 85
i206113|Gnabry|Serge|Germany|AM LM ST LW|179|13 83 77 83 79 84 43 65 82 66 1 4 4 31|42 78 62 67 79 85 74 67 68 84 74 38 44 58
i237086|Kim Min Jae||Korea Republic|CB|186|15 83 73 32 58 63 84 82 73 74 1 3 2 29|80 35 23 30 37 21 36 82 85 65 69 90 85 86
i234396|Davies|Alphonso|Canada|LB LM|179|16 82 93 66 78 84 74 76 94 77 -1 3 4 25|74 85 44 54 63 64 72 89 75 84 71 79 74 72
i229391|Palhinha||Portugal|DM CM|179|19 82 50 68 74 72 83 84 51 77 1 4 2 31|82 72 45 57 67 66 75 82 85 49 81 83 85 91
i269701|Brown|Nathaniel|Germany|LB LM|179|21 81 90 60 76 83 73 59 90 84 -1 3 4 23|43 79 56 40 52 64 74 58 44 88 72 75 75 66
i250955|Stanišić|Josip|Croatia|RB CB LB RM|179|23 80 76 46 69 71 81 75 66 72 1 4 2 26|78 73 23 37 38 44 68 82 76 66 67 79 81 76
i263765|Bischof|Tom|Germany|CM DM LB|179|24 79 57 72 80 80 67 68 65 79 -1 3 3 21|54 78 77 57 85 66 76 64 63 78 79 69 73 68
i234205|Ito|Hiroki|Japan|CB LB|186|27 78 74 57 71 72 80 72 70 59 -1 3 2 27|74 68 45 47 64 48 52 82 78 66 80 81 78 72
i271916|Bryan Zaragoza||Spain|LM LW AM CM|179|12 77 82 72 72 82 30 44 85 61 1 4 4 24|42 80 67 70 67 72 68 52 33 91 69 23 32 49
i78063|Karl|Lennart|Germany|RM AM RW CM|179|14 77 73 73 73 84 34 43 77 69 -1 2 4 18|39 73 59 62 79 75 80 48 34 90 65 34 29 33
i248266|Boey|Sacha|France|RB RM|179|18 75 70 55 66 74 75 76 76 71 1 3 3 25|63 69 45 49 66 44 60 79 75 78 67 77 77 84
i266236|Ibrahimović|Arijon|Germany|LM RM LW RW|179|20 75 85 68 71 77 30 58 84 85 1 3 3 20|64 68 67 67 66 66 64 69 47 83 71 24 30 48
i186569|Ulreich|Sven|Germany|GK|189|22 73 41 69 62 74 41 73 41 29 1 2 1 38|8 14 15 22 11 12 12 60 63 36 30 14 18 25 74 69 74 73 62
i85225|Sapoko Ndiaye|Bara|Senegal|CM DM|179|25 64 81 55 61 70 62 57 77 45 1 3 3 18|55 50 46 52 50 56 53 68 58 70 61 62 66 65`,
BVB: `i235073|Kobel|Gregor|Switzerland|GK|189|1 87 38 85 64 88 44 86 38 32 1 3 1 28|13 13 12 12 10 10 13 71 81 37 33 14 15 24 88 85 88 86 64
i247819|Schlotterbeck|Nico|Germany|CB|186|4 87 81 60 76 74 86 84 77 75 -1 2 2 26|87 70 55 38 67 51 67 92 87 68 89 83 87 84
i229476|Anton|Waldemar|Germany|CB|186|5 84 69 47 68 67 85 85 65 79 1 3 2 30|82 55 39 48 45 42 39 87 87 56 74 82 88 86
i208333|Can|Emre|Germany|CB DM|186|16 81 70 76 71 72 81 82 64 69 1 4 3 32|81 63 64 86 78 71 77 80 85 64 74 78 85 91
i254117|Beier|Maximilian|Germany|AM ST LM LW|179|7 81 86 80 74 81 56 65 86 91 1 3 3 23|75 71 53 65 77 83 74 78 53 81 65 56 39 57
i246863|Nmecha|Felix|Germany|CM DM|179|6 85 83 78 78 84 82 88 79 84 1 2 4 25|83 64 61 57 85 75 72 94 91 77 85 84 85 85
i253109|Veerman|Joey|Holland|CM DM AM|179|10 82 48 74 84 77 66 71 65 76 1 2 3 27|55 80 77 67 82 72 76 62 71 71 88 68 66 68
i229891|Ryerson|Julian|Norway|RB LB RM LM|179|2 82 75 63 76 77 78 82 77 86 1 3 2 28|68 89 76 44 61 62 77 75 80 76 69 74 76 86
i204923|Sabitzer|Marcel|Austria|CM DM AM|179|15 81 74 79 80 80 78 77 76 82 1 4 3 32|62 77 78 80 79 75 77 71 75 76 81 82 77 79
i215441|Guirassy|Serhou|Guinea|ST|179|9 85 72 85 75 81 45 83 73 81 1 4 3 30|90 65 67 80 80 86 76 92 85 77 72 33 44 76
i259633|Konstantelias|Giannis|Greece|AM LW LM CM|179|17 79 80 69 76 84 38 63 82 75 1 4 4 23|45 71 67 63 66 71 78 65 57 89 74 34 38 64
i241050|Meyer|Alexander|Germany|GK|189|13 74 39 71 79 75 41 74 39 19 1 3 1 35|11 13 10 12 9 8 12 68 79 22 29 8 10 22 72 71 75 74 79
i224196|Bensebaini|Ramy|Algeria|CB LB LM|186|3 79 73 70 70 77 79 78 72 74 -1 4 3 31|84 73 62 86 65 72 67 88 77 67 68 74 82 81
i259716|Svensson|Daniel|Sweden|LB LM LW|179|8 79 75 60 76 77 75 75 77 94 -1 4 3 24|64 75 63 44 63 56 71 76 68 81 77 72 75 69
i259356|Chukwuemeka|Carney|Austria|AM CM DM|179|19 78 74 69 75 83 65 70 75 65 1 3 4 22|58 72 52 60 63 71 71 69 77 80 74 61 67 57
i252037|Fábio Silva||Portugal|ST AM LW LM|179|21 78 76 75 67 81 33 76 79 77 1 3 4 24|78 45 46 75 69 76 52 80 74 80 70 22 28 77
i270964|Bellingham|Jobe|England|CM DM|179|23 77 70 69 73 76 80 83 68 85 1 3 3 20|74 64 59 56 69 69 65 90 82 70 77 86 80 80
i70497|Karetsas|Konstantinos|Greece|AM RM CM RW|179|11 76 76 71 74 80 24 47 85 67 -1 4 4 18|26 69 70 55 75 73 79 52 45 90 75 21 31 28
i210772|Drewes|Patrick|Germany|GK|189|24 71 30 70 67 70 30 71 30 41 1 2 1 33|15 15 14 26 12 14 18 65 77 31 28 21 15 35 73 70 70 71 67
i83748|Inácio|Samuele|Italy|AM ST|179|27 70 73 58 67 77 36 49 79 66 1 3 4 18|42 66 44 60 43 65 63 53 45 85 62 39 32 39
i71350|Gadou|Joane|France|CB|186|12 68 73 34 49 51 67 72 69 64 1 2 2 19|69 26 27 38 28 30 34 79 79 48 62 68 69 65
i83476|Kauã Prates||Brazil|LB CB LM|179|14 67 76 37 59 66 61 64 75 66 -1 3 3 18|58 65 34 36 30 32 58 71 65 69 58 61 63 57
i83751|Reggiani|Luca|Italy|CB|186|18 67 62 30 48 60 68 65 58 51 1 3 2 18|68 44 29 32 24 29 31 69 69 62 47 61 72 69
i72419|Lerma|Justin|Ecuador|AM CM LM|179|20 66 77 59 62 69 58 60 74 65 1 3 4 18|58 52 57 58 63 57 56 68 59 77 62 61 62 56
i80873|Albert|Mathis|United States|LM AM LW CM|179|22 66 76 59 61 70 29 37 79 49 1 4 4 17|38 60 39 54 56 64 55 44 32 79 52 34 22 33
i73016|Mané|Filippo|Italy|CB RB|186|25 65 67 25 46 57 65 61 66 42 1 3 2 21|64 21 28 30 19 22 23 71 70 64 54 66 66 60`,
B04: `i211738|Flekken|Mark|Holland|GK|189|1 77 29 75 81 77 32 76 29 28 1 4 1 33|11 14 12 23 11 16 19 62 72 34 56 12 13 32 78 75 77 76 81
i247263|Tapsoba|Edmond|Burkina Faso|CB|186|3 82 74 58 73 72 82 80 73 74 1 4 2 27|84 59 32 77 42 56 54 84 84 66 82 85 81 77
i236804|Medina|Facundo|Argentina|CB LB|186|4 79 73 44 70 72 79 81 67 78 -1 3 3 27|74 64 32 44 41 44 52 82 81 62 76 79 81 84
i212242|Andrich|Robert|Germany|CB DM CM|186|5 78 57 72 75 67 77 81 50 67 1 4 2 31|79 71 76 62 84 64 79 81 85 63 77 77 78 90
i261865|Miguel Gutiérrez||Spain|LB LM|179|2 80 79 71 79 78 76 67 81 73 -1 3 2 25|68 81 45 62 66 72 83 76 61 82 76 78 79 73
i228813|Aleix García||Spain|CM DM AM|179|8 84 76 75 85 85 75 69 78 81 1 4 3 29|51 83 80 62 78 75 84 69 64 87 88 77 77 65
i231521|Palacios|Exequiel|Argentina|CM DM|179|6 83 62 76 79 82 81 71 69 68 1 4 3 27|67 70 54 72 79 74 73 72 67 78 84 86 84 84
i264219|Poku|Ernest|Holland|RM RW LM LW|179|10 76 90 67 68 77 40 64 93 77 1 5 3 22|47 64 48 56 65 65 65 70 59 86 63 38 36 59
i256853|Tillman|Malik|United States|AM CM LW DM|179|11 79 67 77 77 80 67 76 68 76 1 3 4 24|74 69 80 60 82 76 81 81 79 75 78 66 66 68
i234236|Schick|Patrik|Czech Republic|ST|179|9 83 70 83 71 81 38 78 68 71 -1 3 3 30|88 64 56 71 78 85 78 90 86 76 64 25 29 65
i237328|Tella|Nathan|Nigeria|RM ST AM RW|179|7 78 90 74 71 80 46 60 89 78 1 3 3 27|58 74 45 52 70 76 64 71 52 87 65 41 41 54
i204092|Blaswich|Janis|Germany|GK|189|13 74 47 68 59 77 43 76 47 31 1 3 1 35|15 20 8 30 16 18 29 69 74 31 30 19 15 39 76 68 77 76 59
i275029|Maza|Ibrahim|Algeria|AM CM DM|179|15 80 74 69 77 85 64 66 75 83 1 4 4 20|52 70 54 60 64 67 74 67 62 85 79 62 68 54
i276901|Afonso Moreira||Portugal|LM LW|179|16 78 89 71 70 78 50 70 90 87 1 3 3 21|61 73 57 63 63 74 68 77 61 78 62 47 49 68
i273651|Quansah|Jarell|England|CB RB|186|17 77 80 48 62 69 77 76 74 64 1 3 2 23|78 38 37 45 50 44 53 89 82 55 75 77 76 75
i236786|Terrier|Martin|France|AM LM ST LW|179|19 77 73 77 75 78 36 71 77 73 1 3 3 29|75 71 58 73 75 77 77 84 73 72 71 27 31 59
i76416|Kofane|Christian|Cameroon|ST|179|21 77 81 76 62 73 33 74 77 64 1 3 3 20|76 54 51 65 75 77 53 88 76 67 56 23 28 76
i255106|Badé|Loïc|France|CB|186|23 77 61 45 57 67 77 78 54 65 1 3 2 26|77 31 23 33 44 45 35 83 86 56 63 74 81 75
i210324|Hofmann|Jonas|Germany|AM CM|179|24 76 61 75 77 78 64 68 57 73 1 4 3 34|48 75 75 71 75 75 77 59 66 75 76 75 57 70
i247679|Boniface|Victor|Nigeria|ST AM|179|27 76 55 78 65 77 38 76 55 53 1 3 4 25|76 48 58 69 75 76 70 83 86 67 60 33 31 77
i262151|Fernández|Ezequiel|Argentina|DM CM|179|12 75 61 47 67 72 73 78 52 78 -1 5 2 24|60 50 48 46 54 38 51 70 79 73 75 72 75 76
i208618|Lucas Vázquez||Spain|RB RM|179|14 74 62 73 79 79 70 65 60 78 1 4 4 35|58 83 71 56 74 73 83 61 56 75 76 74 69 72
i272781|Ben Seghir|Eliesse|Morocco|AM LM CM LW|179|18 74 73 72 71 78 28 61 75 69 1 3 4 21|55 67 58 70 73 72 70 69 61 80 69 23 28 51
i275028|Arthur||Brazil|RM RB|179|20 73 84 46 69 75 65 58 83 68 1 3 4 23|60 77 42 46 42 44 70 68 49 79 61 65 67 63
i270033|Oermann|Tim|Germany|CB RB DM|186|22 72 77 34 55 62 72 76 71 75 1 2 2 22|72 50 33 33 31 30 38 84 79 63 66 68 76 66
i210366|Lomb|Niklas|Germany|GK|189|25 66 38 58 64 70 38 63 38 40 1 3 1 33|15 15 13 14 11 17 17 61 68 47 32 17 12 27 68 58 70 63 64`,
BMG: `i235018|Nicolas|Moritz|Germany|GK|189|1 79 18 80 77 79 21 78 18 28 1 2 1 28|16 14 14 17 10 9 17 62 74 42 38 15 17 27 84 80 79 78 77
i224841|Diks|Kevin|Indonesia|CB LB RB CM|186|3 77 79 67 70 72 77 78 77 76 1 4 3 29|73 71 52 80 70 66 60 86 79 73 72 77 78 75
i233152|Itakura|Ko|Japan|CB DM CM|186|4 76 65 56 62 73 76 75 75 69 1 4 3 29|74 34 40 38 56 55 41 84 76 69 74 77 76 76
i243354|Sander|Philipp|Germany|CB DM CM|186|5 75 70 67 73 74 77 72 72 76 1 3 2 28|72 73 50 39 74 62 62 78 66 74 76 80 78 81
i239367|Hack|Robin|Germany|LM ST LW AM|179|8 77 77 76 71 80 33 60 81 79 1 4 4 28|49 71 73 58 75 78 77 66 58 86 64 29 31 38
i264194|Castrop|Jens|Korea Republic|LM RB CM LB|179|2 75 80 66 71 77 66 71 80 79 1 3 3 23|54 66 54 42 70 67 63 70 62 86 73 66 69 86
i262669|Leopold|Enzo|Germany|CM DM|179|6 74 68 60 73 76 65 70 73 92 1 3 3 26|49 66 69 43 64 58 72 64 62 84 73 68 69 64
i220876|Honorat|Franck|France|RM ST RW AM|179|11 78 82 75 77 76 54 63 80 82 1 3 4 30|59 86 60 68 75 73 88 70 56 79 75 59 46 57
i204497|Stöger|Kevin|Austria|AM CM LM DM|179|10 74 51 72 79 76 64 61 55 66 -1 3 3 33|45 77 79 71 75 71 80 56 63 78 81 68 66 50
i214096|Kleindienst|Tim|Germany|ST|179|9 80 64 80 62 70 44 86 58 84 -1 5 2 31|90 50 53 70 75 83 54 89 88 51 63 52 39 84
i234943|Neuhaus|Florian|Germany|CM AM DM|179|16 73 59 69 74 72 65 67 60 66 1 3 4 29|55 68 59 56 73 68 76 65 66 76 73 67 67 70
i199803|Batz|Daniel|Germany|GK|189|13 75 36 73 67 78 35 75 36 29 1 3 1 35|20 16 10 23 12 11 10 62 61 44 34 14 17 23 76 73 78 75 67
i243133|Scally|Joe|United States|RB CB RM|179|15 74 79 54 60 69 73 77 79 85 1 3 2 23|64 54 32 39 56 55 60 80 74 75 58 73 77 73
i228859|Lidberg|Isac|Sweden|ST|179|7 73 79 71 58 69 40 81 76 85 1 4 3 27|68 51 43 53 60 77 41 77 82 69 55 41 38 75
i263804|Konoplia|Yukhym|Ukraine|RB RM LB|179|17 73 82 47 71 69 66 71 85 72 1 2 2 27|65 75 42 39 46 41 70 79 67 75 74 70 67 80
i271119|Ullrich|Lukas|Germany|LB LM|179|19 72 68 56 63 72 71 70 70 75 -1 2 2 22|64 70 31 35 51 59 57 72 68 71 58 71 73 68
i245622|Machino|Shuto|Japan|ST AM LW CM|179|21 72 76 73 67 72 40 71 74 74 1 4 3 26|69 58 69 74 71 73 66 87 74 76 62 34 35 58
i272931|Bolin|Hugo|Sweden|LM RM CM LW|179|23 72 74 71 65 76 46 58 77 74 1 3 3 23|50 63 62 57 72 72 67 62 50 84 65 38 58 57
i246919|Čvančara|Tomáš|Czech Republic|ST RM RW|179|24 71 79 69 64 68 33 77 73 65 1 3 2 26|74 62 60 69 67 69 62 80 83 66 62 25 28 78
i274093|Herold|David|Germany|LB LM|179|27 71 69 37 62 68 67 74 68 91 -1 2 3 23|49 70 41 45 34 35 45 63 69 69 57 67 72 70
i86411|Uno|Zento|Japan|DM CM|179|12 71 65 39 62 70 71 66 67 76 1 3 2 22|61 47 33 39 34 38 34 68 63 76 70 70 71 61
i80454|Mohya|Wael|Germany|AM ST|179|14 71 72 65 64 78 38 38 74 58 1 4 4 17|39 59 39 52 64 70 49 43 29 80 57 31 37 36
i242006|Hashioka|Daiki|Japan|RB CB RM DM|179|18 70 69 59 65 68 65 76 64 89 1 3 3 27|65 69 53 50 60 58 64 74 74 62 58 60 66 66
i264763|Chiarodia|Fabio|Italy|CB|186|20 70 65 33 50 58 72 68 64 56 -1 2 2 21|67 51 34 41 38 26 36 74 73 68 54 72 74 69
i257273|Olschowsky|Jan|Germany|GK|189|22 67 22 68 68 68 20 66 22 16 1 3 1 24|13 14 10 15 7 6 13 41 42 30 30 11 11 23 69 68 68 66 68
i82741|Fleck|Fritz|Germany|RW AM RM|179|25 63 67 59 59 68 35 45 68 56 -1 2 3 19|50 57 58 60 57 60 60 47 40 79 55 30 32 42`,
SCF: `i262659|Atubolu|Noah|Germany|GK|189|1 79 52 74 79 80 55 76 52 29 1 3 1 24|13 12 12 14 9 8 13 74 79 32 31 13 12 26 79 74 80 76 79
i262666|Treu|Philipp|Germany|RB LB RM CM|179|3 76 78 46 68 78 68 67 79 92 1 3 3 25|48 74 44 40 44 49 60 62 54 86 63 71 70 67
i207862|Ginter|Matthias|Germany|CB|186|4 83 55 58 71 66 86 77 54 66 1 3 2 32|83 68 42 67 46 54 44 83 84 54 74 84 87 73
i231366|Lienhart|Philipp|Austria|CB|186|5 79 65 28 59 64 80 77 62 68 1 3 2 30|82 41 40 41 34 24 28 85 80 63 70 79 81 77
i208335|Kübler|Lukas|Germany|RB CB DM|179|2 75 76 54 61 67 73 76 74 73 1 2 2 34|58 70 32 58 54 49 46 77 79 66 57 83 73 72
i226168|Eggestein|Maximilian|Germany|DM CM|179|6 76 61 62 69 71 73 79 63 87 1 4 3 29|63 67 48 60 67 54 64 74 76 68 71 75 75 78
i250931|Osterhage|Patrick|Germany|DM CM|179|10 74 74 56 62 68 76 73 72 78 -1 3 3 26|64 53 47 45 60 51 59 76 71 72 66 78 77 72
i212096|Grifo|Vincenzo|Italy|LM LW|179|8 79 66 74 81 80 43 66 68 79 1 2 4 33|47 86 86 75 73 69 88 62 65 76 76 45 41 52
i255185|Suzuki|Yuito|Japan|AM ST|179|9 77 85 68 71 79 48 57 86 82 1 4 3 24|46 62 58 54 68 67 61 61 45 87 67 49 50 56
i240451|Beste|Jan-Niklas|Germany|RM LM RB LB|179|11 77 76 67 78 78 61 62 78 78 -1 3 3 27|41 83 84 58 72 65 86 60 55 82 74 64 63 62
i259750|Matanović|Igor|Croatia|ST|179|7 77 67 74 56 68 35 84 61 78 1 4 2 23|83 38 39 62 55 80 45 89 90 54 52 32 24 75
i268428|Backhaus|Mio|Germany|GK|189|13 77 19 71 71 82 23 76 19 25 1 4 1 22|12 12 13 12 6 8 13 53 56 39 30 13 10 18 78 71 82 76 71
i209846|Günter|Christian|Germany|LB LM|179|15 75 76 59 68 70 71 80 74 76 -1 2 3 33|61 75 69 46 60 51 76 80 81 64 63 72 73 80
i262906|Engelhardt|Yannik|Germany|DM CM|179|16 74 78 51 65 64 73 78 76 91 1 3 2 25|62 59 38 44 58 45 43 78 72 64 68 78 74 78
i234833|Müller|Florian|Germany|GK|189|17 73 43 68 72 79 43 70 43 34 -1 4 1 28|11 12 12 19 12 11 13 63 67 42 27 19 11 25 73 68 79 70 72
i269705|Scherhant|Derry|Germany|LM ST LW AM|179|19 73 80 67 64 76 29 66 82 71 1 3 4 23|56 65 34 61 59 71 72 74 66 75 54 28 24 56
i263022|Rosenfelder|Max|Germany|CB RB|186|21 73 80 30 56 67 75 67 76 59 1 3 3 23|72 47 24 33 30 26 35 88 68 65 61 73 77 67
i270923|Yamamoto|Rihito|Japan|CM DM|179|23 72 60 64 65 71 68 64 62 70 -1 3 2 24|62 41 58 46 70 70 55 67 61 71 73 70 75 65
i234875|Höler|Lucas|Germany|ST AM|179|24 72 65 71 56 63 51 79 63 80 1 2 2 32|78 47 39 54 64 74 50 85 80 65 45 41 54 72
i262668|Makengo|Jordy|France|LB LM|179|27 72 78 36 62 66 69 74 77 69 -1 3 2 25|63 67 34 33 33 34 56 81 78 61 59 70 72 66
i279115|Yilmaz|Berkay|Turkey|LB CM LM DM|179|12 72 75 35 61 70 67 62 78 80 -1 3 2 21|58 69 36 32 32 34 53 69 55 75 53 69 69 54
i279045|Ogbus|Bruno|Switzerland|CB RB|186|14 72 80 27 55 65 72 70 76 60 1 3 2 20|70 49 35 34 24 21 29 81 75 59 59 70 74 68
i239696|Muslija|Florent|Kosovo|AM LM CM LW|179|18 72 73 66 73 75 34 44 78 59 1 3 4 28|38 72 78 68 71 59 78 46 34 86 70 38 33 48
i76570|Gotō|Keisuke|Japan|ST AM|179|20 72 68 72 52 67 30 68 67 66 1 3 2 21|71 31 47 67 71 74 53 83 81 51 44 20 25 35
i74431|Irié|Cyriaque|Burkina Faso|RM ST RW|179|22 70 85 62 62 71 27 70 85 75 -1 2 3 21|44 62 49 56 62 62 68 73 77 73 59 25 27 47
i207897|Jung|Anthony|Germany|CB|186|25 70 53 56 59 60 71 72 52 60 -1 3 2 34|66 55 57 50 58 49 59 72 77 64 61 69 73 72`,
VFB: `i271114|Seimen|Dennis|Germany|GK|189|1 72 37 68 75 76 40 67 37 36 -1 4 1 20|13 10 10 18 9 9 17 67 77 38 35 15 9 22 72 68 76 67 75
i227647|Mittelstädt|Maximilian|Germany|LB LM|179|3 83 76 63 79 78 80 74 78 84 -1 2 3 29|71 88 46 68 70 56 77 79 68 76 74 81 83 77
i239340|Chabot|Julian|Germany|CB|186|4 81 50 38 52 56 83 85 38 70 -1 2 2 28|84 33 30 38 48 21 31 74 91 34 70 80 87 91
i251829|Hendriks|Ramon|Holland|CB LB LM|186|5 76 82 33 59 66 77 76 76 73 -1 4 2 25|76 58 34 42 28 29 40 88 76 66 66 73 87 78
i242602|Vagnoman|Josha|Germany|RB RM|179|2 75 85 61 69 73 69 82 83 84 1 4 3 25|68 72 42 36 66 58 60 88 85 67 65 70 72 70
i257504|El Khannouss|Bilal|Morocco|AM LM CM LW|179|8 78 81 66 76 83 38 56 78 72 1 3 4 22|44 72 68 55 67 69 72 61 56 87 78 41 39 37
i250959|Stiller|Angelo|Germany|DM CM|179|6 83 59 59 84 84 76 72 67 83 -1 3 3 25|67 80 68 39 65 52 69 71 67 82 83 80 78 71
i241925|Führich|Chris|Germany|LM AM LW CM|179|10 78 86 72 72 82 51 58 87 76 1 4 4 28|54 72 67 59 79 73 80 66 49 86 64 43 55 58
i252448|Leweling|Jamie|Germany|RM LM AM RW|179|11 78 83 73 68 81 46 76 81 80 1 4 4 25|59 77 54 55 77 69 55 80 79 77 58 42 46 61
i244176|Undav|Deniz|Germany|ST AM|179|9 85 67 86 76 83 33 81 68 75 1 5 3 30|76 67 66 69 82 88 77 84 84 75 64 18 37 81
i238900|Demirović|Ermedin|Bosnia and Herzegovina|ST|179|7 80 67 82 73 78 42 78 66 73 1 3 3 28|71 69 53 62 78 84 73 80 80 70 66 36 39 77
i223603|Bredlow|Fabian|Germany|GK|189|13 71 41 67 66 74 39 68 41 20 -1 4 1 31|11 8 14 30 7 5 13 60 62 50 20 14 12 18 71 67 74 68 66
i228595|Prömel|Grischa|Germany|CM DM|179|15 77 65 75 72 74 75 79 65 82 1 4 3 31|80 61 54 51 79 75 55 91 76 68 77 75 75 78
i257073|Tiago Tomás||Portugal|LM ST LW AM|179|16 76 85 74 67 79 39 68 85 74 1 3 4 24|67 59 51 70 65 78 68 79 66 78 65 40 37 61
i239096|Karazor|Atakan|Turkey|DM CM|179|17 76 45 36 63 68 77 73 37 78 1 3 2 29|78 39 31 38 29 35 42 69 69 61 68 77 79 78
i260574|Assignon|Lorenz|France|RB RM|179|19 75 76 53 64 73 73 72 73 75 1 3 3 26|68 75 41 48 48 52 63 76 70 71 54 72 75 72
i270532|Pejčinović|Dženan|Germany|ST|179|21 75 76 75 59 73 31 73 72 80 -1 3 3 21|75 50 50 65 73 78 59 82 74 73 55 24 30 61
i278780|Jeltsch|Finn|Germany|CB|186|23 75 72 38 60 65 75 73 63 67 1 4 2 20|71 44 33 48 34 33 42 79 76 59 68 75 79 73
i238379|Nartey|Nikolas|Denmark|AM CM LB LM|179|24 74 73 61 71 78 69 74 71 75 -1 3 3 26|64 68 40 41 60 62 45 77 75 77 67 70 71 70
i75056|Chema||Spain|DM CM|179|27 74 62 47 67 69 73 69 59 68 1 3 3 21|73 58 44 39 58 38 43 74 69 57 68 85 72 67
i270465|Bouanani|Badredine|Algeria|RM RW AM ST|179|12 74 71 68 73 77 33 58 72 70 -1 3 3 21|45 74 66 63 67 69 73 61 59 78 69 28 34 38
i277482|Sauer|Leo|Slovakia|LW LM|179|14 73 88 64 66 76 40 63 86 78 1 3 4 20|39 68 49 55 61 66 64 65 62 83 63 34 46 48
i238476|Zagadou|Dan-Axel|France|CB|186|18 73 46 34 57 50 73 72 34 35 -1 3 2 27|86 46 25 30 25 26 37 75 90 33 66 71 75 74
i266685|Jaquez|Luca|Switzerland|CB|186|20 72 71 42 53 63 72 73 65 63 1 3 2 23|70 38 33 45 34 45 32 78 79 59 63 71 75 70
i247360|Stergiou|Leonidas|Switzerland|RB CB DM|179|22 71 78 42 59 67 70 74 77 68 1 3 2 24|63 56 29 39 35 39 42 81 77 76 65 71 71 71
i234858|Funk|Marius|Germany|GK|189|25 68 39 68 62 67 39 68 39 28 1 3 1 30|12 9 13 19 11 9 10 59 61 37 35 14 9 27 68 68 67 68 62`,
SVW: `i248732|Hein|Karl|Estonia|GK|189|1 73 33 71 69 76 35 73 33 40 1 3 1 24|17 10 12 18 7 8 13 60 62 36 38 12 16 18 72 71 76 73 69
i237595|Friedl|Marco|Austria|CB LB|186|3 77 73 44 64 69 79 77 67 75 -1 2 2 28|71 63 42 45 45 39 45 80 77 65 75 78 79 79
i246836|Pieper|Amos|Germany|CB|186|4 76 65 32 54 53 80 73 60 68 1 3 2 28|80 37 35 52 23 27 30 83 78 38 65 79 81 66
i212977|Stark|Niklas|Germany|CB|186|5 73 75 50 62 66 72 75 73 66 1 3 2 31|75 50 35 39 52 45 41 79 81 65 65 72 72 71
i206591|Weiser|Mitchell|Germany|RB RM CM RW|179|2 77 72 63 74 80 72 68 74 78 1 4 4 32|67 77 52 58 61 65 69 74 64 78 69 76 73 66
i232711|Stage|Jens|Denmark|CM DM|179|8 79 61 76 74 77 77 80 64 84 1 3 3 29|83 68 61 60 82 75 62 85 78 69 78 79 78 79
i261659|Lynen|Senne|Belgium|DM CM CB|179|6 77 67 62 72 67 75 78 60 90 1 3 2 27|64 68 65 50 67 57 62 72 75 55 72 88 73 74
i243350|Agu|Felix|Nigeria|LB LM LW|179|10 74 87 56 64 76 70 62 86 68 1 3 3 26|65 64 34 40 58 58 65 73 54 84 63 68 74 73
i258316|Dinkçi|Eren|Turkey|AM RM LM CM|179|11 73 85 73 68 74 31 60 84 78 1 3 4 24|64 60 62 66 73 74 71 75 59 72 67 27 28 36
i266183|Njinmah|Justin|Germany|ST RM AM RW|179|9 72 92 72 63 73 30 60 91 74 1 3 3 25|56 56 44 66 68 69 70 76 62 78 60 33 25 35
i205431|Füllkrug|Niclas|Germany|ST|179|7 76 46 79 70 71 43 73 40 45 1 4 3 33|87 65 68 86 76 77 72 82 83 51 59 24 46 82
i215522|Schlager|Alexander|Austria|GK|189|13 72 46 70 69 75 46 72 46 24 1 3 1 30|17 20 16 22 18 14 14 61 55 34 18 13 18 26 71 70 75 72 69
i74566|Mbangula|Samuel|Belgium|LM LW|179|15 74 83 71 66 77 35 55 80 73 1 3 4 22|59 72 69 65 67 72 70 64 46 76 60 31 33 55
i247771|Deman|Olivier|Belgium|LB LM|179|16 73 77 63 70 72 68 72 75 83 -1 3 3 26|67 73 58 45 63 61 65 82 66 77 65 69 67 73
i256548|Grüll|Marco|Austria|LM ST RM LW|179|17 73 82 74 68 73 36 68 84 75 1 4 3 28|54 68 73 74 75 74 73 76 72 77 63 29 28 47
i233139|Itten|Cedric|Switzerland|ST|179|19 72 68 74 62 67 36 79 68 72 1 3 3 29|76 62 51 68 73 74 50 88 84 64 59 29 35 73
i271267|Chuki||Spain|AM RM ST CM|179|21 72 71 68 69 74 36 47 74 56 -1 3 3 22|37 61 73 50 73 70 71 46 40 77 68 30 39 51
i240683|Reis|Ludovit|Holland|CM DM|179|23 70 73 63 66 72 67 71 71 77 1 4 3 26|54 54 44 51 62 65 64 68 68 84 73 70 70 72
i221168|Kownacki|Dawid|Poland|ST|179|24 70 71 71 62 71 34 67 72 67 1 3 3 29|68 54 46 77 67 72 56 75 68 73 61 43 25 63
i261182|Malatini|Julián|Argentina|CB RB RM|186|27 69 74 35 57 63 68 74 68 71 1 2 2 25|67 57 40 46 32 36 45 76 75 66 59 72 67 74
i270382|Wójcik|Oskar|Poland|CB|186|12 69 66 33 50 51 70 75 65 70 1 2 2 23|66 46 37 37 35 22 38 77 80 54 57 65 74 68
i271247|Alvero|Skelly|France|DM CM|179|14 68 53 52 62 67 64 81 51 69 1 3 3 24|64 52 40 44 53 49 53 77 94 67 64 63 68 66
i265749|Topp|Keke|Germany|ST|179|18 68 63 68 51 62 30 77 55 60 1 4 2 22|68 48 31 63 55 70 32 78 88 55 46 23 30 70
i82739|Quetant|Kenny|France|ST AM|179|20 68 69 67 50 66 31 63 64 58 1 3 3 20|65 37 38 53 62 68 41 71 69 58 45 28 34 53
i211946|Kolke|Markus|Germany|GK|189|22 67 48 65 61 68 45 69 48 45 1 2 1 36|20 12 13 29 11 15 11 70 75 39 21 21 17 18 66 65 68 69 61
i265580|Stalmach|Dariusz|Poland|CM DM|179|25 66 63 57 63 70 58 63 64 72 1 2 2 20|57 63 36 47 58 58 50 64 60 69 69 57 63 60`,
M05: `i224251|Zentner|Robin|Germany|GK|189|1 77 60 72 59 82 62 72 60 29 1 3 1 31|18 17 16 25 13 14 14 80 83 30 26 18 17 42 80 72 82 72 59
i216275|Mwene|Phillipp|Austria|LB LM RM RB|179|3 75 75 55 69 75 69 69 78 86 1 4 3 32|44 77 46 42 56 52 64 64 64 82 64 72 70 59
i256942|Martel|Eric|Germany|DM CB CM|179|4 76 58 51 64 70 76 82 59 85 1 3 2 24|70 52 43 38 55 50 46 77 81 64 70 78 77 80
i202429|da Costa|Danny|Germany|CB RB RM|186|5 75 78 56 64 68 75 78 75 75 1 3 3 33|69 67 49 40 55 51 66 81 78 65 60 74 76 79
i223671|Posch|Stefan|Austria|CB RB RM|186|2 77 70 55 68 67 79 74 66 70 1 3 2 29|79 73 45 38 54 52 65 83 76 49 70 78 80 73
i225309|Amiri|Nadiem|Germany|CM AM|179|8 80 68 80 83 82 61 73 73 78 1 3 4 29|42 81 84 86 84 77 85 63 69 78 82 69 61 77
i73078|Sano|Kaishū|Japan|DM CM|179|6 81 81 59 68 81 83 76 78 91 1 4 3 25|77 53 45 49 65 55 52 83 68 80 75 88 84 77
i257075|Nebel|Paul|Germany|AM CM|179|10 77 75 74 72 81 49 60 79 90 1 4 4 23|39 70 50 54 74 76 70 55 48 91 69 48 45 54
i223790|Becker|Sheraldo|Suriname|ST LW RW LM|179|11 74 88 72 69 76 35 71 90 72 1 4 3 31|65 72 50 66 68 72 66 84 73 77 67 43 35 60
i258715|Hollerbach|Benedict|Germany|ST AM|179|9 75 83 76 66 79 28 76 86 86 1 4 4 25|63 62 48 65 72 78 47 81 71 83 61 25 24 74
i236636|Caci|Anthony|France|RB RM RW|179|7 77 71 56 72 72 74 75 70 84 1 5 3 29|72 76 48 52 47 57 72 79 72 68 74 73 75 68
i202789|Schwolow|Alexander|Germany|GK|189|13 73 36 72 70 73 37 73 36 31 1 3 1 34|12 9 16 22 15 12 13 61 67 40 26 13 17 27 73 72 73 73 70
i221671|Lee Jae Sung||Korea Republic|CM AM DM|179|15 76 65 71 73 78 66 66 67 85 -1 3 3 34|81 68 54 50 72 71 71 84 56 83 70 68 65 62
i212212|Kohr|Dominik|Germany|CB DM CM|186|16 75 72 63 60 69 74 81 73 76 1 3 2 32|68 42 48 47 71 58 51 80 77 67 64 77 74 95
i233216|Tietz|Phillip|Germany|ST|179|17 75 52 76 57 68 34 83 53 74 1 3 3 29|80 37 59 67 68 78 51 84 87 63 50 25 36 86
i216158|Widmer|Silvan|Switzerland|RB LB RM|179|19 73 75 62 69 71 72 72 72 67 1 3 3 33|72 70 56 56 62 59 70 83 76 73 70 73 70 67
i245940|Silas||Congo DR|ST RW RM|179|21 73 78 68 60 78 49 70 79 64 1 2 5 27|65 66 33 80 49 74 59 82 77 77 45 54 50 59
i228518|Hanche-Olsen|Andreas|Norway|CB|186|23 73 70 38 55 63 73 78 68 68 1 3 2 29|75 58 29 38 32 35 42 83 79 67 61 72 73 86
i198352|Bell|Stefan|Germany|CB|186|24 73 42 38 52 48 76 71 33 43 1 2 2 35|80 43 40 31 30 31 33 69 84 34 68 77 76 75
i240669|Maloney|Lennard|United States|DM CB CM AM|179|27 72 61 44 56 60 74 84 54 82 1 2 2 26|70 48 42 46 45 42 44 76 84 56 63 74 74 87
i244108|Hong Hyun Seok||Korea Republic|AM CM DM|179|12 71 70 70 71 74 65 58 75 69 -1 3 3 27|41 73 65 58 68 71 67 52 48 82 69 68 70 69
i255036|Königsdörffer|Ransford-Yeboah|Ghana|ST RW RM|179|14 71 87 68 64 73 42 66 85 82 1 3 3 24|68 61 42 60 66 70 63 79 64 79 59 40 42 48
i266061|Kawasaki|Sota|Japan|CM RB DM RM|179|18 71 70 62 65 75 61 63 77 83 1 4 3 25|59 50 59 52 59 63 60 66 52 81 70 67 56 64
i238068|Richter|Marco|Germany|RM AM CM RW|179|20 71 68 70 70 72 48 62 84 68 1 4 4 28|66 68 67 56 72 69 69 79 65 80 68 40 56 41
i256127|Bøving|William|Denmark|ST AM LM CM|179|22 71 77 69 66 75 32 63 78 74 1 4 4 23|64 66 61 52 67 70 68 74 61 87 58 28 28 53
i263873|Kinzig|Maximilian|Germany|GK|189|25 59 34 58 57 60 33 59 34 22 1 3 1 22|11 14 11 19 7 5 11 44 45 26 21 13 14 27 58 58 60 59 57`,
SGE: `i227370|Zetterer|Michael|Germany|GK|189|1 75 39 71 81 77 41 74 39 38 1 5 1 31|19 17 14 15 14 16 14 66 70 32 64 21 16 29 74 71 77 74 81
i257278|Theate|Arthur|Belgium|CB LB|186|3 78 67 40 70 70 78 80 66 75 -1 3 2 26|73 68 37 32 58 23 53 82 82 64 75 82 78 82
i236532|Koch|Robin|Germany|CB|186|4 79 63 44 62 65 80 82 55 77 1 4 2 30|83 41 28 38 42 40 31 85 84 61 73 79 80 80
i256500|Collins|Nnamdi|Germany|CB RB RM|186|5 74 84 30 64 68 74 75 83 67 1 3 2 22|70 66 20 25 24 28 44 86 79 63 63 73 76 72
i232639|Doan|Ritsu|Japan|RM AM RB CM|179|2 80 76 71 77 84 44 64 79 87 -1 3 4 28|59 75 68 56 70 74 76 77 59 90 70 44 36 43
i262880|Onyedika|Raphael|Nigeria|DM CM|179|8 78 73 64 69 72 75 84 73 87 1 3 2 25|63 51 44 48 69 60 59 81 84 70 76 75 76 80
i268896|Larsson|Hugo|Sweden|CM DM|179|6 77 72 72 71 77 71 76 66 81 1 3 3 22|61 47 53 53 69 75 64 73 74 76 76 77 70 75
i257540|Knauff|Ansgar|Germany|LM AM RM LW|179|10 76 89 71 69 76 57 64 88 76 1 3 3 24|48 74 43 51 65 75 69 67 55 78 53 59 57 73
i275328|Uzun|Can|Turkey|AM ST CM|179|11 78 73 81 72 81 38 64 75 67 1 4 4 20|61 60 61 69 80 83 84 73 68 80 67 36 30 50
i192318|Götze|Mario|Germany|CM AM RM RW|179|9 77 52 73 82 82 53 64 61 66 1 4 4 34|47 78 72 79 65 73 82 60 64 77 79 61 41 62
i244257|Burkardt|Jonathan|Germany|ST|179|7 82 80 83 67 81 44 76 82 79 1 4 3 26|75 62 52 77 76 86 60 80 76 76 60 42 38 73
i277929|Kauã Santos||Brazil|GK|189|13 71 34 65 63 77 37 62 34 24 1 1 1 23|10 11 12 16 8 4 13 58 64 31 34 8 14 29 76 65 77 62 63
i270670|Chaïbi|Farès|Algeria|AM CM LM DM|179|15 76 70 68 79 77 70 72 71 81 1 3 4 23|67 79 72 61 63 71 78 74 69 74 80 69 71 69
i269728|Bahoya|Jean-Mattéo|France|LM AM LW CM|179|16 76 94 67 68 78 46 59 91 66 1 3 4 21|45 72 51 62 59 73 68 69 60 84 61 36 52 43
i260407|Wahi|Elye|Côte d Ivoire|ST|179|17 76 89 75 64 76 31 65 83 61 1 4 4 23|67 58 57 66 73 75 66 81 71 80 58 28 29 52
i274952|Højlund|Oscar|Denmark|CM DM|179|19 74 73 66 69 75 75 73 69 74 1 3 3 21|66 54 48 45 65 68 54 73 70 76 73 76 75 79
i279622|Aséko|Noël|Germany|CM DM RM AM|179|21 72 69 61 67 74 68 67 72 73 1 3 2 20|61 54 43 44 61 63 56 71 62 78 68 70 72 70
i255150|Nkounkou|Niels|France|LM LB|179|23 72 81 49 69 74 65 65 79 59 -1 2 3 25|55 76 31 37 42 50 71 73 68 76 68 68 66 65
i78474|Amaimouni|Ayoube|Morocco|RM RW|179|24 72 82 71 63 77 25 56 84 65 -1 3 4 21|49 60 47 56 68 73 63 64 53 85 60 25 22 49
i278228|Baum|Elias|Germany|RB RM|179|27 71 75 50 61 68 67 68 76 77 1 3 2 20|58 70 27 41 40 43 62 72 65 71 62 66 69 63
i76282|Ebnoutalib|Younes|Germany|ST LM|179|12 70 76 68 53 68 24 71 74 69 1 3 3 22|67 38 50 62 57 72 54 79 75 66 51 11 24 59
i71672|Kosugi|Keita|Japan|LB LM|179|14 69 81 40 56 67 65 61 85 68 -1 2 3 20|48 72 35 41 36 44 63 64 54 84 52 60 72 68
i256658|Ngankam|Jessic|Germany|ST|179|18 68 80 67 59 69 27 74 81 70 1 4 3 26|60 65 43 60 66 67 48 84 80 70 50 15 36 62
i76519|Arrhov|Love|Sweden|AM LM CM LW|179|20 65 70 59 59 66 50 59 75 67 1 3 3 18|47 48 40 41 59 60 46 57 52 74 60 50 54 66
i86824|Pimpong|Malik|Denmark|ST LM RM LW|179|22 64 72 63 53 64 30 60 70 66 1 3 3 18|61 49 33 72 55 67 45 70 66 66 43 31 24 34
i183513|Grahl|Jens|Germany|GK|189|25 63 41 60 58 64 44 62 41 39 1 2 1 37|13 19 10 21 13 12 11 64 74 44 20 23 13 33 65 60 64 62 58`,
FCU: `i201269|Rønnow|Frederik|Denmark|GK|189|1 78 48 78 69 79 47 77 48 32 1 2 1 34|12 14 7 17 13 9 16 66 67 34 30 12 11 17 78 78 79 77 69
i265576|Querfeld|Leopold|Austria|CB|186|3 77 57 50 58 57 78 78 49 68 1 3 2 22|82 33 41 54 65 34 29 83 85 51 74 73 79 74
i260931|Van den Bosch|Zeno|Belgium|CB|186|4 75 54 28 66 53 75 73 41 62 1 4 2 23|77 45 27 33 25 28 60 76 80 42 76 72 75 70
i222493|Friedrich|Marvin|Germany|CB|186|5 72 58 41 54 50 74 71 52 55 1 2 2 30|78 43 26 38 35 39 39 73 79 40 64 72 75 72
i250941|Köhn|Derrick|Ghana|LB LM|179|2 75 84 69 71 77 69 70 86 71 -1 3 4 27|58 75 69 43 74 67 74 79 71 79 70 69 73 65
i236898|Aebischer|Michel|Switzerland|CM DM|179|8 74 59 67 72 75 74 70 68 74 1 4 3 29|62 68 65 51 69 66 67 71 70 75 72 76 77 67
i211999|Khedira|Rani|Tunisia|DM CM|179|6 76 63 44 58 62 79 83 53 80 1 3 2 32|75 42 41 46 51 34 38 79 83 54 65 78 79 86
i247026|Schäfer|András|Hungary|CM AM DM|179|10 74 71 62 69 76 65 70 73 85 1 4 4 27|48 63 53 42 71 57 45 64 63 82 71 73 67 72
i193254|Trimmel|Christopher|Austria|RB RM|179|11 75 61 65 74 68 74 79 53 73 1 3 3 39|72 85 68 60 65 61 77 78 82 54 72 75 74 79
i277799|Ilić|Andrej|Serbia|ST|179|9 75 71 71 58 69 31 81 70 72 1 3 2 26|80 43 37 59 60 74 46 89 85 53 48 21 30 80
i225632|Burke|Oliver|Scotland|ST RM AM RW|179|7 73 95 70 64 67 41 73 93 67 1 3 3 29|75 61 62 51 65 74 57 86 80 65 60 36 40 60
i257480|Raab|Matheo|Germany|GK|189|13 70 30 69 67 70 25 70 30 30 1 3 1 27|10 11 13 17 8 5 14 47 45 24 23 10 12 27 70 69 70 70 67
i271659|Kemlein|Aljoscha|Germany|CM DM|179|15 74 59 61 70 74 71 73 66 87 1 3 3 22|63 62 44 50 63 63 54 71 69 69 72 73 75 66
i257771|Juranović|Josip|Croatia|RB RM LM LB|179|16 73 75 64 75 74 69 65 78 64 1 4 3 31|57 80 79 82 62 57 78 71 61 82 69 69 72 75
i211879|Haberer|Janik|Germany|CM RM AM RW|179|17 73 64 67 70 73 63 70 61 74 1 3 3 32|54 59 55 61 67 63 69 64 67 68 72 72 64 73
i268116|Rothe|Tom|Germany|LB LM|179|19 73 63 50 70 68 71 76 66 77 -1 3 3 21|75 83 30 35 37 52 77 82 79 57 70 73 68 67
i276372|Ansah|Ilyas|Germany|ST AM LW LM|179|21 73 79 71 60 73 27 73 82 74 1 3 4 21|65 57 39 60 63 74 52 77 80 72 54 23 21 53
i239138|Jeong Woo Yeong||Korea Republic|AM ST CM|179|23 73 75 62 68 78 36 61 77 80 1 4 3 26|61 70 40 50 56 66 52 68 54 86 61 30 32 55
i215449|Skov|Robert|Denmark|LB RB RM LM|179|24 72 67 77 76 74 67 66 69 57 -1 3 3 30|59 83 86 80 82 71 87 69 67 74 70 69 67 72
i229286|Skarke|Tim|Germany|ST RM AM RW|179|27 72 85 73 63 74 47 65 86 67 1 3 3 29|52 68 49 54 72 71 64 74 68 77 56 47 49 53
i276583|Burcu|Livan|Turkey|LM LW RW RM|179|12 72 72 67 67 75 52 58 77 71 1 3 3 21|56 67 65 45 67 69 62 65 52 83 67 56 55 57
i241941|Nsoki|Stanley|France|CB LB DM|186|14 71 79 38 62 66 70 76 75 71 -1 2 2 27|74 59 31 37 36 34 49 86 78 64 65 69 72 73
i237295|Latte Lath|Emmanuel|Côte d Ivoire|ST|179|18 70 86 67 61 71 37 68 88 78 1 3 3 27|72 61 50 68 64 67 54 85 64 91 64 25 41 60
i262587|Ljubičić|Marin|Croatia|ST RW AM RM|179|20 69 72 70 58 70 24 73 74 72 1 4 3 24|67 48 60 69 69 70 46 78 72 77 47 21 16 75
i252456|Klaus|Carl|Germany|GK|189|22 68 27 69 66 71 29 66 27 31 1 2 1 32|10 10 11 13 8 7 11 49 51 29 28 9 12 21 68 69 71 66 66
i80165|Markgraf|Andrik|Germany|LB LM|179|25 63 71 39 51 61 61 52 75 61 -1 3 2 20|55 60 45 40 37 38 55 59 45 77 48 58 67 58`,
TSG: `i193698|Baumann|Oliver|Germany|GK|189|1 84 37 81 80 84 39 81 37 39 1 2 1 36|16 14 11 22 13 11 12 66 69 45 35 21 18 32 85 81 84 81 80
i239890|Kabak|Ozan|Turkey|CB|186|3 78 68 37 59 66 76 80 63 65 1 3 2 26|80 26 31 51 30 35 32 93 83 65 74 70 80 86
i276646|Hranáč|Robin|Czech Republic|CB|186|4 76 70 38 52 53 76 78 65 68 1 2 2 26|80 30 28 42 38 25 31 87 84 55 65 75 77 73
i259074|Hajdari|Albian|Kosovo|CB LB|186|5 76 60 32 56 55 77 79 61 71 -1 3 2 23|73 54 29 36 29 31 37 81 82 56 71 78 77 80
i254566|Wimmer|Patrick|Austria|LM AM LW LB|179|2 77 80 69 71 81 49 72 82 77 1 4 5 25|44 71 50 52 68 70 64 70 73 85 62 48 47 65
i244050|Burger|Wouter|Holland|CM DM|179|8 78 71 68 77 75 76 83 68 90 -1 4 3 25|72 75 69 52 73 68 74 82 81 64 79 74 79 79
i276969|Avdullahu|Leon|Kosovo|DM CM|179|6 79 69 61 79 78 72 75 66 90 1 4 2 22|60 74 52 45 77 54 76 71 71 69 83 76 70 68
i263041|Prass|Alexander|Austria|LB LM CM LW|179|10 76 75 67 74 76 71 76 76 82 -1 2 3 25|67 77 66 57 76 59 68 79 73 78 73 71 69 74
i244470|Coufal|Vladimír|Czech Republic|RB RM|179|11 80 73 57 74 74 77 78 71 91 1 3 3 34|73 85 67 49 62 50 79 78 68 68 69 77 78 86
i216354|Kramarić|Andrej|Croatia|AM ST CM|179|9 81 67 83 78 84 33 72 69 82 1 4 4 35|69 73 77 94 79 83 82 73 68 79 73 29 25 71
i265577|Asllani|Fisnik|Kosovo|ST AM|179|7 79 65 80 65 78 29 76 67 82 1 4 3 24|76 45 54 71 77 82 69 83 77 79 56 27 24 62
i257638|Philipp|Luca|Germany|GK|189|13 68 24 64 64 70 26 69 24 20 1 2 1 25|12 9 10 13 6 4 11 48 50 29 22 10 13 20 68 64 70 69 64
i256564|Lemperle|Tim|Germany|ST RW RM|179|15 77 81 75 67 76 40 76 78 79 1 3 3 24|69 67 45 64 59 80 53 81 75 74 62 30 42 73
i246618|Hložek|Adam|Czech Republic|ST RM AM RW|179|16 76 76 77 72 77 30 78 76 73 1 4 3 24|70 69 68 66 77 76 68 85 83 69 68 23 32 69
i232805|Bernardo||Brazil|LB CB|179|17 75 66 53 63 68 75 76 67 77 -1 3 3 31|73 60 60 43 68 38 58 79 75 67 63 72 78 75
i232873|Machida|Koki|Japan|CB|186|19 75 72 40 60 56 75 77 67 66 -1 3 2 29|76 47 25 35 35 34 29 86 83 53 67 74 75 73
i74871|Arthur Chaves||Brazil|CB|186|21 75 81 37 52 54 76 76 76 79 1 4 2 25|77 36 30 45 25 38 30 87 74 58 67 75 79 74
i274834|Rots|Mats|Holland|LB CM|179|23 74 80 60 71 73 67 75 85 88 -1 3 3 20|61 74 55 40 56 62 67 81 73 69 66 70 66 64
i268504|Daghim|Adam|Denmark|RM ST RW AM|179|24 74 92 67 64 74 51 72 91 81 -1 4 3 20|56 65 53 58 64 70 59 77 67 77 61 52 53 73
i245863|Gendrey|Valentin|France|RB RM|179|27 74 74 37 60 67 72 72 79 75 1 2 3 26|60 71 34 45 28 40 60 76 70 73 57 72 77 73
i73921|De Cat|Nathan|Belgium|DM CM|179|12 71 58 50 67 67 68 68 54 72 1 3 2 18|65 55 45 55 45 46 58 67 68 59 76 67 70 65
i235526|Geiger|Dennis|Germany|DM CM|179|14 71 55 53 72 76 63 56 56 56 1 3 3 28|29 65 55 40 67 46 68 41 49 84 74 69 67 78
i267782|Conté|Bambasé|Germany|AM ST|179|18 70 75 64 64 72 34 61 74 80 1 4 3 23|49 65 43 42 64 66 64 62 58 77 51 23 43 44
i80218|Lenz|Cajetan|Germany|DM CM|179|20 69 60 54 64 65 67 71 63 69 1 3 2 20|64 58 42 44 53 54 57 75 76 52 66 68 68 62
i75654|Vogt|Alessandro|Switzerland|ST|179|22 69 68 70 47 64 25 73 66 68 1 2 3 21|67 28 37 64 59 74 51 78 80 67 34 23 18 60
i73072|Petersson|Lúkas|Iceland|GK|189|25 65 38 60 59 69 35 64 38 27 1 2 1 22|18 12 11 10 9 8 13 61 66 29 29 7 10 28 70 60 69 64 59`,
FCA: `i242818|Dahmen|Finn|Germany|GK|189|1 76 52 70 80 79 52 75 52 33 1 3 1 28|12 14 12 11 6 8 13 63 55 52 36 13 12 20 76 70 79 75 80
i258432|Matsima|Chrislain|France|CB|186|4 77 80 34 52 58 79 78 73 72 1 3 2 24|80 38 23 43 24 29 31 89 82 48 54 77 81 75
i202201|Gouweleeuw|Jeffrey|Holland|CB|186|5 76 68 58 66 64 78 73 66 56 1 2 2 35|76 60 54 44 76 46 45 83 78 65 74 77 78 77
i244068|Schlotterbeck|Keven|Germany|CB|186|15 76 62 30 53 56 77 73 56 54 -1 3 2 29|78 25 32 39 26 23 29 83 84 54 64 78 78 67
i266433|Kade|Anton|Germany|RM LM AM RW|179|8 76 81 73 71 75 41 69 82 79 1 3 3 22|57 71 55 50 75 73 60 75 69 78 71 29 35 56
i246594|Massengo|Han-Noah|France|DM CM|179|6 76 69 53 70 75 73 75 67 86 1 3 3 25|62 56 44 51 56 45 58 72 71 85 75 75 75 72
i257889|Jakić|Kristijan|Croatia|DM CM|179|16 75 63 62 64 68 75 79 68 78 1 3 2 29|69 53 45 49 70 52 41 77 76 65 70 73 76 88
i269305|Fellhauer|Robin|Germany|RM CM DM RW|179|10 75 80 60 70 73 72 76 77 91 1 3 2 28|64 73 43 39 57 59 61 77 70 69 69 73 74 70
i236477|Claude-Maurice|Alexis|France|AM ST|179|9 77 75 73 73 82 68 66 77 74 1 3 4 28|59 64 69 64 76 72 82 71 61 87 72 68 71 69
i199439|Gregoritsch|Michael|Austria|ST|179|7 76 51 78 68 69 42 75 39 65 -1 3 3 32|84 62 73 64 73 79 78 82 87 53 58 33 40 58
i259306|Rieder|Fabian|Switzerland|AM CM RM DM|179|11 76 75 71 73 76 55 67 75 90 -1 3 3 24|38 59 74 68 74 70 75 58 59 77 76 57 59 60
i271949|Labrović|Nediljko|Croatia|GK|189|13 72 41 67 63 75 40 72 41 28 1 2 1 26|12 12 14 18 8 9 11 68 78 46 41 15 18 31 73 67 75 72 63
i76922|Behrens|Hennes|Germany|LB LM CM|179|3 73 70 39 62 73 71 63 71 75 -1 2 2 21|58 69 37 45 34 35 44 64 53 75 55 73 74 75
i224425|Wolf|Marius|Germany|RB RM RW|179|2 73 73 70 70 71 69 76 74 75 1 4 2 31|57 73 70 52 70 71 69 76 76 66 64 68 72 77
i253036|Mbuku|Nathanaël|Congo DR|RM LM CM RW|179|17 73 89 63 68 74 33 58 90 73 -1 2 4 24|37 70 56 64 58 62 66 61 54 87 66 29 36 48
i274226|Kömür|Mert|Germany|AM ST CM|179|19 73 71 67 66 76 38 53 75 65 1 4 3 21|56 53 53 61 67 67 67 62 49 79 65 26 35 48
i73731|Banks|Noahkai|United States|CB|186|21 72 66 35 54 59 73 73 62 66 1 3 2 19|75 42 35 48 30 32 42 81 78 57 56 68 76 66
i269912|Brackelmann|Calvin|Germany|CB LB|186|23 71 80 47 59 53 69 80 73 72 -1 3 2 27|72 51 47 45 44 45 53 89 87 58 67 62 72 71
i224883|Mounié|Steve|Benin|ST|179|24 70 62 70 64 66 44 79 52 66 1 3 2 31|76 60 55 67 70 68 55 84 86 57 60 42 41 78
i256118|Keitel|Yannik|Germany|DM CM CB|179|27 70 62 48 63 65 69 72 63 62 1 4 2 26|73 49 49 48 49 44 42 78 73 66 70 68 73 79
i268837|Rodrigo Ribeiro||Portugal|ST RW RM|179|12 69 72 66 58 71 22 61 70 69 1 3 3 21|69 49 35 70 60 70 42 73 68 66 55 16 17 30
i259559|Breithaupt|Tim|Germany|DM CM CB|179|14 68 53 44 60 60 69 68 45 73 1 3 2 24|68 40 38 40 63 32 39 65 70 57 66 66 69 58
i278834|Suso|Sima|Germany|DM LB CB CM|179|18 66 63 46 63 65 65 67 59 62 -1 3 2 21|62 58 38 47 44 42 43 71 74 55 66 65 69 55
i80729|Ogundu|Uchenna|Nigeria|ST|179|20 66 92 64 48 59 25 64 90 58 1 3 3 20|66 33 43 67 62 66 47 88 77 52 41 12 25 31
i269951|Kastanaras|Thomas|Germany|ST|179|22 63 59 64 51 60 22 62 61 55 1 3 3 23|59 40 58 65 57 68 53 70 73 63 43 21 14 39
i85547|Wisbereit|Tom|Germany|GK|189|25 56 20 54 51 57 24 55 20 24 1 3 1 18|10 11 10 17 8 5 13 56 74 23 19 7 13 26 60 54 57 55 51`,
S04: `i203775|Karius|Loris|Germany|GK|189|1 74 55 70 70 76 55 74 55 36 1 3 1 33|14 14 14 19 16 18 12 72 75 51 41 21 11 21 74 70 76 74 70
i223697|Gosens|Robin|Germany|LB|179|3 78 68 73 72 74 76 75 73 84 -1 3 3 32|78 74 58 55 66 77 69 81 67 71 75 78 78 80
i231838|Wöber|Maximilian|Austria|CB LB|186|4 73 54 52 66 64 73 70 54 51 -1 2 2 28|74 63 69 58 62 41 65 69 76 60 68 74 73 81
i225487|Kuruçay|Hasan|Turkey|CB|186|5 72 64 49 55 55 70 80 61 76 1 4 2 29|70 25 40 55 54 42 26 79 83 57 67 70 71 77
i254245|Becker|Timo|Germany|RB CB RM|179|2 72 74 58 60 65 71 79 72 79 1 3 2 29|71 63 35 49 59 55 45 86 82 51 62 67 73 68
i262936|El-Faouzi|Soufiane|Germany|CM DM AM|179|6 73 74 61 69 75 67 72 76 94 1 4 3 24|45 57 59 50 58 63 70 63 59 82 70 70 71 80
i239099|Schallenberg|Ron|Germany|DM CM CB|179|17 71 66 49 59 63 68 75 62 90 1 3 2 27|66 46 39 35 49 48 42 70 68 62 64 74 68 76
i248573|Dina Ebimbe|Junior|Cameroon|LM RM LW RW|179|8 72 79 64 69 73 69 74 80 66 1 3 3 25|59 65 49 57 57 66 59 79 76 76 70 74 71 77
i212240|Karaman|Kenan|Turkey|AM ST CM|179|7 74 73 73 70 75 32 74 75 82 1 3 3 32|73 67 52 77 68 75 62 82 72 73 68 30 24 66
i240916|Ljubičić|Dejan|Austria|CM AM RM RW|179|11 73 68 68 70 73 69 76 67 80 1 4 3 28|66 66 47 57 68 69 64 75 74 71 72 69 71 75
i180930|Džeko|Edin|Bosnia and Herzegovina|ST|179|9 78 47 81 73 76 40 75 44 68 1 5 3 40|86 67 54 67 76 83 67 75 82 62 75 50 28 65
i202873|Müller|Kevin|Germany|GK|189|13 70 49 66 65 71 48 70 49 31 1 2 1 35|13 12 16 20 15 13 13 70 76 48 34 20 10 41 70 66 71 70 65
i253102|Aouchiche|Adil|Algeria|AM LM CM LW|179|10 72 75 65 71 76 54 57 77 63 1 3 4 24|58 71 71 55 67 64 74 67 54 90 68 45 57 54
i237708|Sylla|Moussa|Mali|ST|179|15 72 85 71 59 72 25 67 86 76 1 3 3 26|66 54 45 65 68 74 61 80 67 81 52 16 24 52
i244204|Katić|Nikola|Bosnia and Herzegovina|CB|186|16 72 58 35 46 53 70 86 49 82 1 2 2 29|72 29 26 33 43 27 27 80 89 33 56 68 73 85
i257877|Adamu|Junior|Austria|ST|179|19 70 78 70 55 70 26 61 79 68 1 3 3 25|67 43 58 72 65 69 63 76 61 77 41 24 21 48
i229472|Porath|Finn|Germany|RM LM LB RB|179|21 69 75 63 66 71 63 68 79 75 1 4 3 29|58 67 55 59 67 59 65 73 63 81 63 63 63 71
i256753|Tanaka|Satoshi|Japan|DM CB CM|179|23 69 69 57 65 69 66 67 76 66 -1 4 2 24|62 57 53 44 55 56 45 76 68 75 70 66 72 62
i78537|Ayhan|Mertcan|Turkey|CB|186|24 69 71 54 64 63 68 71 68 65 1 3 2 19|67 54 61 47 56 48 67 75 73 55 66 66 72 71
i72964|Becker|Vitalie|Germany|LB LM LW|179|27 68 76 59 66 65 61 65 77 77 -1 3 2 21|50 68 63 35 63 58 69 64 55 75 65 59 65 75
i201122|Kalas|Tomáš|Czech Republic|CB|186|12 68 66 47 52 54 66 74 52 67 1 3 2 33|67 49 31 53 54 38 29 73 80 52 52 64 68 70
i269566|Gantenbein|Adrian|Switzerland|RB RM|179|14 67 77 48 59 64 60 71 74 80 1 3 2 25|54 64 44 38 42 51 56 69 67 67 60 61 63 71
i237509|Lasme|Bryan|France|ST RW RM|179|18 67 90 64 53 62 24 75 86 68 1 3 3 27|59 48 38 66 62 60 58 88 88 66 52 14 12 47
i73235|Gomis|Christian|Senegal|ST AM CM|179|20 66 92 65 52 65 31 68 92 62 1 2 2 26|55 51 52 62 62 65 57 84 77 69 33 20 32 48
i224094|Bachmann|Janik|Germany|DM CM AM|179|22 66 54 57 59 56 62 80 53 78 1 2 2 30|72 49 29 39 51 59 48 81 85 34 59 60 65 68
i80780|Siebeking|Johannes|Germany|GK|189|25 59 24 56 55 61 27 55 24 22 -1 3 1 20|14 14 14 14 12 13 10 52 60 28 20 14 14 23 59 56 61 55 55`,
SVE: `i269301|Kristof|Nicolas|Austria|GK|189|1 72 30 72 71 73 28 71 30 29 1 5 1 26|11 12 13 14 7 8 10 49 48 30 36 19 12 23 72 72 73 71 71
i261745|Günther|Lasse|Germany|LB LM|179|3 70 85 62 63 69 63 66 81 72 -1 3 2 23|53 70 43 56 56 57 63 73 69 72 58 60 66 48
i73135|Sirch|Luca|Germany|CB DM|186|4 72 70 46 65 63 73 73 65 76 1 3 2 27|65 64 54 37 50 45 50 74 73 63 67 69 77 70
i262591|Pinckert|Lukas|Germany|CB|186|5 71 75 41 57 61 69 78 69 82 1 2 2 26|69 58 28 39 32 44 47 79 78 57 59 68 70 75
i216416|Gyamerah|Jan|Ghana|RB RM RW|179|2 69 80 48 58 65 64 70 76 79 1 4 3 31|60 64 34 55 58 42 61 75 69 70 57 65 65 58
i246301|Poręba|Łukasz|Poland|DM CM|179|8 71 67 53 64 67 68 72 68 75 1 3 2 26|59 54 56 54 52 53 43 71 72 72 69 71 67 66
i234860|Condé|Amara|Guinea|DM CM|179|6 69 61 59 67 71 64 68 75 79 1 4 3 29|58 59 60 50 62 59 67 70 62 78 69 66 65 70
i262978|Zimmerschied|Tom|Germany|LM LW|179|10 71 76 61 67 71 39 62 77 83 1 4 3 27|46 66 59 46 57 63 69 62 55 79 63 26 46 55
i70037|Onyeka|Francis|Germany|AM ST CM|179|11 70 67 69 64 72 48 58 65 64 -1 4 3 19|55 57 55 68 68 73 59 64 60 71 64 32 51 44
i260925|Petkov|Lukas|Bulgaria|RM RW|179|9 73 82 70 68 72 56 64 80 76 1 4 3 25|49 69 53 60 70 69 67 67 62 73 64 54 58 53
i276660|Futkeu|Noel|Germany|ST|179|7 73 74 72 53 72 29 70 71 76 1 3 3 23|73 35 44 70 68 74 50 82 75 76 40 20 29 47
i238489|Boss|Tim|Germany|GK|189|13 64 47 62 60 64 48 62 47 29 1 3 1 33|8 9 18 33 11 9 13 61 67 48 28 19 9 31 67 62 64 62 60
i251320|Rohr|Maximilian|Germany|CB|186|15 71 55 53 64 61 70 76 52 69 1 4 2 31|69 52 29 35 54 48 54 67 83 44 71 69 71 71
i229200|Le Joncour|Florian|France|CB|186|16 69 58 38 42 41 70 76 43 69 -1 2 2 31|71 35 36 50 32 33 30 76 83 38 35 68 70 68
i270554|Keidel|Felix|Germany|LB RB LM RM|179|17 68 74 48 69 69 62 62 75 73 1 3 2 23|56 69 63 46 54 39 67 69 60 78 67 59 65 49
i268916|Krattenmacher|Maurice|Germany|AM ST CM DM|179|19 68 74 64 61 73 45 57 76 71 1 5 3 21|43 52 40 55 65 64 65 59 57 84 59 47 43 39
i73002|Schmahl|Frederik|Germany|CM DM|179|21 67 63 59 67 68 57 67 72 70 1 3 3 23|55 63 56 57 57 58 65 70 68 65 64 56 59 58
i275436|Darvich|Noah|Germany|RM AM RW ST|179|23 67 76 63 60 73 34 58 78 70 -1 4 4 19|43 57 48 55 68 62 76 60 58 84 52 37 31 42
i238631|Schnellbacher|Luca|Germany|ST|179|24 67 65 66 53 67 41 71 80 78 1 4 3 32|70 30 41 62 65 66 42 80 69 71 53 34 43 66
i262898|Ceka|Jason|Germany|RM RW|179|27 67 69 62 62 72 34 48 77 67 -1 3 3 26|49 61 48 58 66 61 64 50 33 90 64 30 33 62
i73057|Campbell|Cole|United States|RM RW|179|12 67 82 57 59 71 26 42 87 57 -1 3 4 20|40 63 44 56 47 62 54 50 36 85 53 27 21 34
i76133|Mokwa|David|France|ST|179|14 67 68 67 49 65 28 58 69 55 -1 3 3 22|66 53 34 52 59 72 47 72 69 68 33 23 26 30
i246858|Mickelson|Nicholas|Thailand|LB RB LM RM|179|18 66 72 33 52 62 61 70 72 76 1 4 2 27|57 59 30 34 31 28 49 74 72 66 42 59 63 58
i244233|Pfeiffer|Luca|Germany|ST AM CM|179|20 66 34 66 50 59 33 78 35 56 1 3 2 30|73 42 39 57 54 68 51 78 92 33 41 22 38 70
i73004|Gerezgiher|Filimon|Germany|RM LM ST RW|179|22 63 75 58 58 65 36 61 77 52 -1 3 3 26|50 58 46 60 51 59 59 69 65 67 51 45 31 60
i189917|Lehmann|Frank|Germany|GK|189|25 61 32 62 65 60 33 57 32 27 1 3 1 37|9 9 8 36 16 12 9 55 65 41 32 15 10 34 63 62 60 57 65`,
PAD: `i262322|Noll|Nahuel|Germany|GK|189|1 69 54 65 74 72 57 69 54 29 1 4 1 23|12 9 11 10 8 8 12 56 49 43 38 11 12 24 70 65 72 69 74
i236467|Götze|Felix|Germany|CB DM|186|4 72 68 51 64 67 72 73 65 74 1 2 3 28|68 45 52 33 48 52 59 74 72 69 69 72 72 72
i278178|Scheller|Tjark|Germany|CB CM DM|186|5 71 58 36 53 54 71 74 55 69 1 3 2 24|72 44 27 39 38 31 36 78 78 42 58 65 74 68
i276371|Hansen|Mattes|Germany|CB DM CM|186|15 69 63 40 63 63 69 70 65 69 1 3 2 22|66 51 39 41 32 38 36 71 69 69 70 65 72 72
i238363|Obermair|Raphael|Philippines|LM RM LW RB|179|11 72 83 64 67 71 65 71 86 85 1 4 3 30|56 72 70 59 65 63 72 76 67 74 56 65 68 63
i276311|Castañeda|Santiago|United States|DM CM|179|10 70 66 49 65 68 67 68 75 84 1 4 2 21|62 45 40 41 49 46 45 72 61 68 72 67 67 62
i270901|Ulrich|Laurin|Germany|CM AM LW DM|179|6 71 69 61 69 74 60 64 73 81 1 4 4 21|53 55 54 48 61 59 55 65 59 85 74 58 65 54
i239925|Klaas|Sebastian|Germany|CM AM|179|16 68 73 62 69 70 49 53 82 75 1 3 3 28|40 63 58 42 60 61 58 50 42 80 68 59 45 52
i276367|Curda|Laurin|Germany|RM RB CB|179|2 72 82 58 70 66 68 84 78 86 1 3 3 24|70 72 41 46 56 58 59 88 87 65 71 66 70 75
i244024|Batista Meier|Oliver|Germany|AM LM ST CM|179|9 70 73 66 68 75 32 54 77 73 1 3 3 25|51 63 67 56 65 67 70 60 49 89 62 20 29 42
i279116|Zeitler|Deniz|Germany|ST LW AM LM|179|7 68 75 68 56 69 40 56 72 59 1 4 3 19|63 51 49 53 66 72 44 71 60 67 51 39 44 40
i234383|Schubert|Markus|Germany|GK|189|13 65 45 63 62 67 39 60 45 27 1 3 1 28|10 12 13 12 9 8 14 65 56 44 30 16 11 23 67 63 67 60 62
i267899|Vidović|Gabriel|Croatia|LM LW AM|179|8 68 68 67 61 74 26 54 70 64 1 3 4 22|48 52 56 60 72 68 71 58 57 73 48 22 24 34
i238656|Tigges|Steffen|Germany|ST|179|17 68 59 66 57 56 45 80 54 68 -1 3 2 28|73 59 33 55 57 67 42 82 88 37 48 40 42 75
i276287|ter Horst|Jano|Germany|RB CB|179|19 68 73 37 54 61 67 68 69 74 1 3 2 24|68 60 23 37 35 32 36 73 69 66 58 69 65 57
i250926|Hoffmeier|Marcel|Germany|CB LB LM|186|3 67 75 44 61 65 66 73 76 78 1 3 2 27|64 55 42 44 38 40 51 79 72 71 63 66 67 67
i229184|Baack|Tom|Germany|CM DM CB|179|21 67 64 57 62 64 65 76 66 86 1 4 2 27|57 45 39 33 59 55 56 70 72 69 67 64 66 73
i257307|Bätzner|Nick|Germany|AM RM CM RW|179|23 67 68 60 70 70 53 59 71 70 1 4 3 26|37 66 64 54 62 61 68 54 56 83 70 55 56 53
i270008|Gayret|Timur|Germany|CM AM RM DM|179|24 67 70 58 63 71 55 62 74 81 -1 3 4 28|39 52 52 48 54 61 45 55 55 73 65 59 54 58
i79816|Müller|Ruben|Germany|AM LM ST CM|179|27 67 77 57 65 66 55 54 75 63 1 3 3 21|41 65 43 49 59 57 54 54 53 69 64 52 59 44
i212879|Michel|Sven|Germany|ST LW AM LM|179|12 67 66 69 63 70 33 69 70 68 -1 3 3 36|53 64 59 63 67 67 72 66 70 76 54 32 31 68
i76924|Đurić|Luka|Bosnia and Herzegovina|CM DM AM|179|14 67 60 58 65 66 58 61 65 65 1 3 3 23|55 50 50 62 54 61 50 62 59 55 70 59 62 62
i266012|Marino|Stefano|Germany|ST|179|18 67 74 64 49 68 23 65 73 69 1 4 3 22|66 34 30 65 54 68 50 75 68 83 45 21 14 52
i79503|Awortwie-Grant|Nyamekye|Germany|CB|186|20 67 75 27 41 48 66 76 66 74 1 3 2 26|65 29 20 35 20 24 27 77 80 55 48 66 67 70
i275262|Sticker|Jonah|Germany|LB CB RB DM|179|22 66 72 30 61 66 61 63 71 62 1 2 2 22|60 64 49 40 27 30 55 71 64 72 58 63 62 62
i276408|Pruhs|Florian|Germany|GK|189|25 60 32 58 57 66 32 50 32 25 1 3 1 20|13 11 13 19 6 9 13 53 58 35 19 10 11 22 61 58 66 50 57`,
AJA: `i276761|Diop|Mamadou|Mauritania|GK|189|1 70 35 67 66 74 31 71 35 34 1 3 1 26|11 10 15 15 6 8 13 63 73 26 17 6 12 30 70 67 74 71 66
i260100|Oppegård|Fredrik|Norway|LB LM|179|3 71 80 60 64 70 66 64 80 69 -1 4 3 24|55 67 55 46 56 58 58 72 63 76 62 71 69 56
i257204|Diomandé|Sinaly|Côte d Ivoire|CB|186|4 74 62 50 61 58 73 76 52 68 1 3 2 25|76 49 53 45 55 39 52 79 78 57 61 70 76 78
i277503|Akpa|Clément|Côte d Ivoire|CB|186|5 73 69 42 61 67 74 72 70 67 -1 2 2 24|73 64 37 45 36 42 56 80 74 63 48 75 76 69
i268440|Sy|Lamine|France|RB RM|179|2 73 89 39 57 65 69 56 86 69 1 3 2 24|57 63 36 42 34 39 58 67 48 75 48 73 72 58
i272894|Danois|Kévin|France|CM DM|179|8 76 71 63 74 76 69 68 72 84 1 3 3 22|62 68 66 61 62 63 65 71 62 66 76 74 74 61
i259205|Ahamada|Naouirou|France|CM AM DM|179|6 70 64 62 67 73 61 62 74 64 1 3 2 24|56 59 46 49 61 62 48 67 58 75 68 65 67 70
i276315|Piedfort|Arthur|Belgium|DM CM|179|10 70 59 32 54 57 69 71 66 76 1 3 2 21|63 35 25 44 25 30 30 70 68 55 65 70 70 72
i239631|Namaso|Danny|Cameroon|LM ST AM LW|179|11 73 79 71 62 77 23 68 80 72 1 3 3 26|56 56 50 65 68 73 59 78 76 80 47 20 15 42
i274692|Labeau Lascary|Rémy|France|ST LM RM LW|179|9 73 76 73 65 72 28 61 75 69 1 3 3 23|70 67 54 69 71 73 58 74 62 57 53 20 23 46
i242577|Faivre|Romain|France|RM RW|179|7 75 66 72 75 79 62 65 76 73 -1 3 4 28|61 77 79 80 75 70 81 73 63 81 67 66 64 59
i206218|Nardi|Paul|France|GK|189|13 69 52 65 66 70 48 67 52 20 1 3 1 32|17 10 10 16 10 10 12 60 53 35 34 21 14 24 70 65 70 67 66
i263028|Okoh|Bryan|Switzerland|CB|186|15 73 71 31 54 60 71 77 62 66 -1 5 2 23|75 46 41 36 26 24 25 83 84 53 61 65 74 74
i263112|Senaya|Marvin|Ghana|RB CB|179|16 72 69 46 59 67 70 67 70 72 1 3 2 25|63 68 42 45 45 48 58 72 69 63 57 72 73 56
i260943|Casimir|Josué|Haiti|RM ST RB AM|179|17 71 82 68 63 71 43 67 80 75 1 3 3 24|63 67 56 61 67 70 58 77 68 68 49 45 39 51
i228681|Sierralta|Francisco|Chile|CB|186|19 70 43 33 52 52 69 73 41 50 1 3 2 29|67 55 32 40 25 34 37 71 84 48 45 70 68 77
i230144|Dioussé|Assane|Senegal|DM CM|179|21 69 54 47 64 72 66 64 64 70 -1 3 3 28|60 50 45 56 54 37 63 66 60 79 67 67 70 68
i245563|Bair|Theo|Canada|ST|179|23 69 74 66 51 64 29 80 71 63 1 3 3 27|72 43 51 59 62 68 50 91 93 62 44 23 28 64
i263421|Coulibaly|Lasso|Côte d Ivoire|RM RW|179|24 68 88 55 58 71 33 60 91 55 1 3 3 23|44 51 37 49 40 60 52 67 60 78 59 21 36 66
i275337|Makosso|Christ|Congo|CB RB RM|186|27 67 70 35 48 58 67 71 69 61 1 3 2 22|65 40 35 45 30 35 39 77 76 58 50 65 68 69
i263031|Fofana|Sékou|Côte d Ivoire|LB LM|179|12 67 73 33 51 60 64 67 70 74 -1 3 2 23|51 58 34 36 24 43 39 68 71 66 44 59 70 46
i78215|Siwe|Telli|France|CB|186|14 66 59 24 44 48 68 66 63 54 1 2 2 21|66 37 26 32 21 18 38 73 72 53 37 62 73 64
i75051|Zossou|Aristide|Côte d Ivoire|LM RM LW RW|179|18 63 83 52 55 66 34 55 90 73 1 2 3 21|46 56 48 55 48 52 56 63 50 81 51 31 37 44
i255216|Maddy|Eros|Holland|RM RW|179|20 62 86 53 54 66 27 50 87 51 1 3 3 25|32 53 43 49 48 53 53 56 52 82 49 25 28 42
i80649|Mandengue|Rayan|Cameroon|LM LW|179|22 62 80 46 55 65 26 59 77 57 1 3 3 20|41 55 36 53 39 48 46 62 68 65 48 27 26 38
i80648|Mezerette|Louis|France|GK|189|25 60 32 57 60 63 30 58 32 28 1 2 1 20|12 13 18 14 11 10 13 45 48 35 22 7 14 23 58 57 63 58 60`,
RCL: `i271918|Risser|Robin|France|GK|189|1 81 36 76 84 84 39 78 36 36 1 3 1 21|9 12 10 11 7 8 18 64 71 31 45 15 13 32 82 76 84 78 84
i270997|Baidoo|Samson|Austria|CB|186|3 78 74 26 54 65 77 79 68 65 1 3 2 22|72 27 25 35 18 22 34 84 86 55 65 72 81 77
i75320|Ganiou|Ismaëlo|France|CB|186|4 77 73 56 61 67 77 80 70 77 1 3 2 21|74 56 48 38 56 52 65 84 81 55 54 73 80 78
i221284|Gradit|Jonathan|France|CB|186|5 77 64 29 63 69 77 77 66 68 1 3 2 33|74 63 28 36 27 19 44 81 79 59 59 77 79 80
i229236|Udol|Matthieu|France|LB LM|179|2 81 70 61 76 76 79 84 70 91 -1 3 2 30|77 85 56 46 63 59 78 85 82 76 74 78 80 80
i238463|Haidara|Amadou|Mali|CM DM|179|8 75 61 67 75 76 71 68 69 74 1 2 3 28|51 74 62 62 71 62 75 65 65 77 75 77 73 71
i73348|Titraoui|Yacine|Algeria|DM CM|179|6 73 64 58 71 74 69 67 68 70 1 3 3 23|55 56 51 53 53 60 67 66 62 68 76 69 74 74
i246688|Abdulhamid|Saud|Saudi Arabia|RB RM CM RW|179|10 77 86 50 67 75 71 71 86 82 1 3 3 27|62 77 43 48 45 41 62 70 64 82 66 72 75 73
i203486|Hazard|Thorgan|Belgium|AM LW ST CM|179|11 75 62 74 75 78 53 67 75 76 1 4 4 33|42 74 77 75 72 75 76 62 66 84 74 63 45 57
i233866|Édouard|Odsonne|France|ST|179|9 78 68 77 66 76 45 73 67 67 1 4 3 28|78 58 71 74 70 80 72 86 82 62 59 39 46 55
i204970|Thauvin|Florian|France|RW ST RM AM|179|7 82 70 79 84 83 46 68 70 84 -1 3 4 33|68 84 74 78 84 77 85 71 62 78 79 48 42 61
i199721|Gorgelin|Mathieu|France|GK|189|13 70 47 69 68 72 47 71 47 26 -1 2 1 36|11 11 13 14 16 13 17 65 70 40 14 17 15 15 67 69 72 71 68
i223597|Aguilar|Ruben|France|RB RM|179|15 77 64 53 70 74 75 75 73 87 1 2 3 33|57 74 33 38 45 49 62 70 66 73 70 77 79 83
i74896|Ivanović|Franjo|Croatia|ST|179|16 75 74 76 66 72 29 73 70 70 1 3 3 22|64 64 66 73 73 79 68 76 76 66 54 19 31 70
i227232|Sotoca|Florian|France|ST RW AM RM|179|17 74 56 74 74 70 50 71 52 58 1 3 3 35|79 76 64 69 69 75 68 79 76 58 70 49 46 73
i259816|Sima|Abdallah|Senegal|LW LM|179|19 73 87 74 66 71 41 72 84 71 1 4 3 25|75 69 51 61 67 77 68 88 74 75 60 35 38 62
i77105|Bulatović|Andrija|Montenegro|CM DM|179|21 73 68 58 74 73 64 63 65 76 1 3 3 19|57 71 74 58 52 59 71 63 57 65 77 68 68 60
i77633|Fofana|Rayan|France|ST|179|23 73 87 71 59 72 35 63 83 63 1 3 3 20|69 66 41 64 65 75 44 79 64 69 49 34 31 55
i239744|Cuisance|Michaël|France|CM RM AM RW|179|24 72 67 67 74 78 51 66 74 85 -1 3 4 27|47 74 69 65 69 64 81 63 60 83 72 52 55 57
i251633|Skóraś|Michał|Poland|LW LM|179|27 71 81 64 64 74 44 70 84 79 1 3 4 26|48 66 44 52 67 63 68 69 63 85 63 43 39 75
i77056|Čelik|Nidal|Bosnia and Herzegovina|CB|186|12 71 59 35 52 58 69 74 52 59 1 3 2 20|71 44 30 42 31 32 45 78 82 46 51 71 73 72
i259027|Chávez|Jhoanner|Ecuador|LB LM LW|179|14 70 81 59 64 70 65 65 83 65 -1 2 3 24|59 67 38 60 52 58 60 75 64 71 59 64 68 63
i255838|Nawrocki|Maik|Poland|CB|186|18 70 71 51 58 61 70 69 70 56 1 4 2 25|68 40 35 40 53 49 41 76 72 68 71 70 72 74
i176994|Gurtner|Régis|France|GK|189|20 69 39 66 70 68 42 71 39 32 1 2 1 39|10 10 10 24 8 9 9 61 68 32 30 13 12 35 65 66 68 71 70
i75319|Antonio|Kyllian|France|CB|186|22 69 63 37 54 61 71 64 59 60 1 3 2 18|67 44 29 31 32 36 47 69 68 54 52 72 73 59
i77709|Sagnan|Souleymane|Mali|CB|186|25 66 61 35 51 52 66 66 53 48 -1 3 2 21|63 49 30 41 32 33 47 70 75 47 53 67 69 67`,
LIL: `i239254|Özer|Berke|Turkey|GK|189|1 79 40 74 72 82 44 79 40 38 1 3 1 26|10 15 11 21 12 11 24 61 61 31 34 18 19 29 79 74 82 79 72
i231318|Perraud|Romain|France|LB LM|179|3 78 71 75 78 76 72 72 74 82 -1 2 3 28|65 81 71 60 80 70 77 73 65 74 76 76 72 75
i269493|Alexsandro||Brazil|CB|186|4 78 62 40 63 58 78 81 53 64 -1 5 2 27|80 44 34 48 37 34 51 84 88 36 72 76 80 82
i262071|Ngoy|Nathan|Belgium|CB|186|5 77 79 49 63 71 77 78 77 72 1 3 2 23|78 58 16 24 41 48 44 84 83 69 68 73 79 73
i270559|Tiago Santos||Portugal|RB RM|179|2 75 82 56 71 75 70 62 85 61 1 3 3 24|46 76 50 53 59 48 65 68 60 77 72 74 73 69
i278901|Bouaddi|Ayyoub|Morocco|DM CM|179|8 80 75 56 74 79 75 76 76 81 1 3 3 18|66 59 52 54 51 55 62 79 75 69 81 79 80 69
i190674|André|Benjamin|France|DM CM|179|6 80 54 64 73 76 79 83 53 89 1 3 3 36|80 70 53 66 65 61 68 80 79 66 77 80 81 85
i232360|Perrin|Gaëtan|France|RM LM RW LW|179|10 75 79 71 75 76 37 63 81 76 1 4 3 30|62 77 75 68 71 71 75 75 60 82 72 25 34 51
i262088|Haraldsson|Hákon Arnar|Iceland|AM LM CM LW|179|11 78 77 67 75 81 57 70 77 87 1 4 3 23|45 70 68 58 66 69 67 63 57 86 74 61 56 82
i253167|Félix Correia||Portugal|LM RM LW RW|179|9 75 84 69 69 76 42 64 86 82 1 2 4 25|48 72 50 61 65 70 73 67 58 85 64 43 44 56
i276048|Fernandez-Pardo|Matias|Belgium|ST LM LW|179|7 78 91 77 70 82 43 76 91 83 1 3 3 21|58 69 60 70 79 76 64 83 77 81 60 41 41 65
i237525|Bodart|Arnaud|Belgium|GK|189|13 72 58 69 70 72 55 72 58 20 1 3 1 28|15 15 11 10 11 20 15 64 55 58 42 25 12 15 72 69 72 72 70
i213296|Bentaleb|Nabil|Algeria|DM CM|179|15 77 50 72 77 79 71 73 51 64 -1 2 4 31|62 65 71 83 78 65 70 69 76 70 79 73 74 77
i178509|Giroud|Olivier|France|ST|179|16 77 47 78 70 72 41 76 45 53 -1 3 3 39|86 61 65 86 70 77 73 85 88 54 62 42 37 73
i73449|Igamane|Hamza|Morocco|ST AM|179|17 76 79 74 63 78 34 76 81 65 1 4 4 23|69 58 49 62 67 78 72 86 83 80 58 31 35 72
i246548|Sahraoui|Osame|Morocco|LM AM LW ST|179|19 75 81 63 68 81 45 53 88 75 1 5 5 25|30 68 44 51 59 66 69 52 43 93 67 50 46 52
i278172|Mbappé|Ethan|France|RM CM RW DM|179|21 74 82 67 70 75 55 55 78 68 -1 2 3 19|56 69 57 59 64 70 67 63 48 71 71 56 59 52
i73355|Önal|Başar|Turkey|LM RM LW RW|179|23 74 81 68 68 76 30 69 79 80 1 2 3 22|51 70 59 60 66 69 74 69 62 76 64 18 30 71
i241821|Bayo|Mohamed|Guinea|ST|179|24 74 69 75 59 73 26 68 71 69 1 2 3 28|70 57 51 68 70 76 67 80 78 68 46 23 19 38
i227794|Verdonk|Calvin|Indonesia|LB CB LM|179|27 73 76 58 69 67 70 74 74 69 -1 2 2 29|69 74 69 58 63 49 74 79 74 70 64 68 73 77
i274447|Mukau|Ngal ayel|Congo DR|DM CM RM RB|179|12 73 70 61 66 70 70 75 68 76 -1 2 2 21|66 52 38 40 63 60 58 75 73 66 71 71 72 79
i252961|Nianzou|Tanguy|France|CB|186|14 71 60 37 55 63 69 74 53 65 1 3 2 24|73 37 30 42 25 32 40 77 78 53 65 69 69 75
i259054|Tiago Morais||Portugal|LW LM RW RM|179|18 69 81 67 62 74 25 56 80 73 1 5 3 22|59 61 66 69 65 67 73 67 52 85 60 15 23 41
i278207|Edjouma|Noah|France|RM AM RW|179|20 69 69 65 62 73 29 52 70 65 -1 2 3 20|42 62 39 58 58 69 57 52 54 68 61 21 26 31
i77364|Diaoune|Soriba|France|LM AM LW|179|22 67 78 57 60 69 36 53 78 58 1 3 3 19|46 60 48 51 54 59 58 57 49 75 57 37 36 58`,
LYO: `i263139|Greif|Dominik|Slovakia|GK|189|1 81 25 76 83 82 24 82 25 17 1 3 1 29|10 14 10 14 5 9 12 57 60 21 43 14 11 16 78 76 82 82 83
i211256|Tagliafico|Nicolás|Argentina|LB LM|179|3 78 68 56 70 75 77 76 74 78 -1 2 3 34|77 74 40 46 46 57 66 84 71 75 72 79 79 83
i225859|Niakhaté|Moussa|Senegal|CB|186|4 81 68 49 65 64 82 81 59 77 -1 3 2 30|77 63 36 74 38 49 49 76 84 50 70 82 83 81
i208364|Clinton Mata||Angola|CB|186|5 77 79 61 68 74 77 78 73 84 1 3 3 33|74 65 70 49 67 53 71 82 75 73 71 79 78 76
i225782|Maitland-Niles|Ainsley|England|RB RM CM RW|179|2 77 79 65 74 76 72 74 76 77 1 3 3 29|55 72 50 82 63 66 68 75 73 73 74 73 76 72
i219683|Tolisso|Corentin|France|CM DM AM|179|6 82 68 79 80 76 79 82 66 84 1 2 3 32|85 75 69 72 82 75 74 87 81 62 85 79 80 81
i265459|Morton|Tyler|England|DM CM|179|10 79 65 65 80 77 74 74 67 84 1 3 3 23|68 76 73 62 69 61 77 72 68 73 84 76 75 75
i256420|Fofana|Malick|Belgium|LM LW|179|8 77 85 69 70 83 40 46 87 65 1 5 4 21|32 71 52 58 66 74 64 50 35 90 64 35 43 51
i247050|Šulc|Pavel|Czech Republic|AM ST|179|7 79 74 77 75 78 47 73 74 86 1 3 3 25|57 74 55 66 75 81 68 71 68 77 75 43 51 70
i268763|Nuamah|Ernest|Ghana|RM RW|179|11 74 81 70 69 78 24 58 85 61 -1 3 4 22|37 71 58 49 71 71 75 64 62 78 61 17 21 41
i243580|Openda|Loïs|Belgium|ST AM|179|9 80 94 79 69 78 30 75 94 69 1 4 3 26|76 69 53 74 70 80 66 93 77 83 59 26 23 74
i234371|Descamps|Rémy|France|GK|189|13 75 45 72 65 76 43 75 45 28 -1 4 1 30|14 10 12 12 6 9 18 64 63 29 24 17 11 29 74 72 76 75 65
i263815|Abner Vinícius||Brazil|LB LM CM|179|15 76 80 60 73 74 71 69 79 72 -1 2 3 26|54 77 51 42 55 59 75 71 67 79 74 72 74 69
i256104|Tessmann|Tanner|United States|DM CM|179|16 75 53 65 71 71 72 80 47 79 1 4 3 24|69 62 60 48 72 58 58 73 84 61 75 72 76 72
i262102|Kluivert|Ruben|Holland|CB|186|17 75 85 34 58 65 74 77 77 73 1 3 2 25|73 55 29 43 25 25 49 88 82 63 63 73 78 67
i225263|Ćaleta-Car|Duje|Croatia|CB|186|19 74 53 40 55 57 73 77 52 60 1 4 2 29|75 28 31 38 27 32 28 80 84 34 68 73 74 79
i246402|Bidstrup|Mads|Denmark|DM CM|179|21 73 70 58 69 70 71 74 67 84 1 3 3 25|67 63 44 42 57 60 55 74 72 70 71 72 72 68
i80067|Merah|Khalis|France|AM CM DM|179|23 73 66 55 71 78 58 45 69 55 1 3 3 19|46 60 58 50 55 58 63 48 39 81 74 61 62 49
i262105|Duranville|Julien|Belgium|RM LM LW RW|179|24 72 88 61 63 82 26 49 90 58 1 3 5 20|33 64 55 48 63 61 63 56 47 91 59 23 28 43
i262404|Bacher|Felix|Austria|CB|186|27 72 57 34 47 56 71 80 64 75 1 3 2 25|73 24 27 35 32 30 38 84 85 56 51 68 75 73
i71170|Nartey|Noah|Denmark|CM ST AM|179|12 71 66 61 65 75 57 64 69 73 1 3 3 20|43 53 45 39 62 63 50 57 62 74 69 66 62 58
i83396|Boudache|Kaïl|Algeria|RM ST RW AM|179|14 71 72 59 67 76 30 45 75 56 -1 2 4 20|39 65 41 53 61 58 72 46 39 84 64 28 33 47
i83214|Himbert|Rémi|France|ST RW LW RM|179|18 70 75 70 59 74 33 58 74 60 1 3 3 18|53 57 44 58 62 73 61 66 61 72 53 26 38 45
i246947|Akouokou|Paul|Côte d Ivoire|DM CM|179|20 69 63 56 64 69 68 63 64 49 1 2 2 28|61 59 39 49 56 54 48 68 65 65 60 71 73 75
i276188|Ouédraogo|Mohamed|Burkina Faso|LB LM LW|179|22 69 75 37 60 65 64 66 73 70 -1 2 3 23|54 69 32 42 33 36 48 68 66 66 57 66 67 62
i77093|Diarra|Lassine|Mali|GK|189|25 64 33 60 58 66 34 63 33 25 1 3 1 23|11 14 14 15 6 9 10 56 62 25 23 7 11 23 65 60 66 63 58`,
ASM: `i190941|Hrádecký|Lukáš|Finland|GK|189|1 79 38 77 64 81 40 79 38 34 1 3 1 36|11 11 15 20 14 11 11 58 55 43 33 18 10 31 81 77 81 79 64
i272785|Mawissa|Christian|France|CB LB|186|3 75 79 31 57 64 75 74 72 69 -1 5 2 21|73 53 28 42 21 28 42 83 76 57 56 75 77 74
i226229|Kehrer|Thilo|Germany|CB|186|4 77 69 44 65 65 79 77 61 71 1 5 2 29|76 64 39 41 40 37 54 82 79 62 67 77 81 78
i202335|Dier|Eric|England|CB|186|5 77 46 62 66 62 77 80 33 58 1 2 2 32|80 60 67 74 71 52 66 78 90 34 80 74 76 84
i245211|Teze|Jordan|Holland|RB RM CM RW|179|2 78 76 55 71 73 76 78 75 80 1 2 2 26|74 76 41 36 58 48 52 77 78 70 74 77 76 76
i275138|Camara|Lamine|Senegal|CM DM|179|8 80 79 69 82 79 71 72 82 82 1 3 3 22|48 81 76 55 75 65 73 69 66 79 82 74 76 75
i229261|Zakaria|Denis|Switzerland|DM CM CB|179|6 81 80 67 74 77 80 85 72 80 1 3 3 29|78 68 46 48 69 64 63 89 86 67 79 79 82 86
i225663|Golovin|Alexandr|Russia|AM LM CM LW|179|10 78 72 75 78 82 59 66 73 76 1 4 4 30|46 76 81 60 82 73 82 61 56 83 73 71 68 78
i226627|Minamino|Takumi|Japan|LM AM LW ST|179|11 77 75 73 75 81 40 64 84 74 1 4 3 31|53 72 69 72 71 74 76 69 58 89 67 49 39 64
i247463|Balogun|Folarin|United States|ST|179|9 80 84 80 63 78 24 71 82 70 1 4 3 25|75 58 52 74 75 83 59 86 74 76 57 18 18 59
i263781|Vanderson||Brazil|RB RM CM RW|179|7 77 78 62 74 77 72 71 79 77 1 3 3 25|68 77 72 49 59 63 74 77 67 76 67 72 74 71
i239364|Köhn|Philipp|Switzerland|GK|189|13 77 48 79 69 78 46 75 48 28 1 2 1 28|12 11 14 16 7 8 10 65 63 56 30 12 13 28 77 79 78 75 69
i253004|Ansu Fati||Spain|LM AM LW ST|179|15 77 81 75 73 80 30 53 82 60 1 4 4 23|62 71 72 78 72 75 75 68 49 83 71 20 32 48
i264422|Abline|Matthis|France|ST LW RW LM|179|16 76 86 76 67 81 33 65 83 81 1 3 3 23|68 71 53 72 78 75 69 80 69 84 53 35 22 33
i270050|Biereth|Mika|Denmark|ST|179|17 76 75 76 63 71 31 76 69 73 1 3 3 23|79 57 50 72 70 79 62 85 79 64 58 24 23 69
i244915|Salisu|Mohammed|Ghana|CB|186|19 76 57 36 50 55 77 80 55 67 -1 3 2 27|71 40 32 40 28 30 50 80 87 47 58 79 78 79
i279700|Coulibaly|Mamadou|France|CM DM|179|21 73 70 63 69 74 66 70 66 72 -1 2 3 22|56 58 43 48 61 65 60 68 70 72 74 71 69 67
i76616|Detourbet|Mathys|France|LM LW|179|23 73 76 66 69 79 20 40 83 44 1 3 4 19|57 67 53 54 68 67 70 61 40 83 69 18 15 31
i261531|Nazinho||Portugal|LB LM|179|24 72 75 33 61 68 67 65 78 65 -1 2 3 23|57 73 37 44 31 34 54 73 67 66 62 69 71 57
i278065|Sané|Sadibou|Senegal|CB|186|27 70 65 39 50 50 71 73 63 64 1 3 2 22|69 36 31 43 39 31 36 77 77 42 54 70 73 73
i275019|Diop|Edan|France|LM LW|179|12 68 69 63 67 72 41 44 70 34 1 3 3 22|48 66 59 58 57 66 60 51 45 73 66 36 36 50
i70893|Idumbo|Stanis|Belgium|LM LW|179|14 68 78 61 61 70 27 56 75 66 1 3 3 21|60 59 52 55 60 65 47 66 53 79 59 20 15 46
i274126|Brunner|Paris|Germany|ST LM|179|18 66 65 67 54 68 27 59 69 55 1 4 4 20|62 47 40 59 59 72 63 70 65 72 46 24 28 48
i271661|Lienard|Yann|France|GK|189|20 65 23 61 60 66 23 63 23 27 1 3 1 23|12 9 18 11 8 7 34 55 66 33 21 7 13 21 65 61 66 63 60
i81663|Cabral|Pape|France|DM CM|179|22 63 61 53 59 60 61 62 66 62 1 3 2 19|56 52 45 47 50 52 49 64 60 58 62 63 64 66
i82978|Touré|Ilane|France|RB CB RM|179|25 62 70 43 54 62 58 63 67 64 1 3 3 20|57 51 37 41 37 43 58 67 65 66 56 65 58 56`,
NCE: `i235633|Diouf|Yehvann|Senegal|GK|189|1 76 52 73 74 78 50 72 52 44 1 3 1 26|14 13 13 11 8 8 12 66 62 48 30 15 11 26 79 73 78 72 74
i254548|Bard|Melvin|France|LB LM CB DM|179|3 76 83 52 68 73 72 75 77 81 -1 3 3 25|59 75 33 45 52 45 70 76 71 73 68 72 75 77
i177413|Witsel|Axel|Belgium|DM CM CB|179|4 76 34 64 74 73 76 73 34 58 1 4 3 37|78 68 64 76 62 62 71 74 80 51 74 80 74 74
i255533|Ndayishimiye|Youssouf|Burundi|CB DM|186|5 75 66 49 68 71 75 78 64 75 1 3 2 27|75 59 59 57 41 46 58 83 83 67 70 74 77 70
i239093|Clauss|Jonathan|France|RB RM|179|2 77 83 68 75 77 71 69 80 82 1 3 3 33|60 81 76 52 65 68 76 74 63 81 67 71 75 67
i213367|Abergel|Laurent|France|CM DM|179|8 76 57 56 74 74 71 75 62 88 1 3 3 33|54 67 54 53 53 51 56 65 69 69 79 75 75 78
i210896|Sanson|Morgan|France|CM AM DM|179|6 75 60 72 75 75 70 74 67 79 1 4 3 32|65 73 68 68 72 71 76 74 72 74 76 71 74 73
i253157|Boudaoui|Hicham|Algeria|CM DM|179|10 75 73 67 73 76 73 75 74 89 1 3 3 26|68 68 58 54 67 68 77 75 67 79 73 73 75 75
i244892|Diop|Sofiane|Morocco|LW LM AM CM|179|11 76 77 71 75 80 54 52 80 71 1 3 4 26|39 74 74 60 75 69 77 49 36 80 68 56 58 68
i234239|Hein|Gauthier|France|AM RM ST CM|179|9 76 76 76 74 79 36 57 78 74 -1 3 4 30|38 70 71 80 78 74 80 53 46 92 73 40 35 63
i256476|Cho|Mohamed-Ali|France|RW ST RM|179|7 74 80 68 69 76 26 59 82 70 -1 3 3 22|65 70 50 64 65 70 61 77 62 74 61 21 22 33
i257235|Boulhendi|Teddy|Algeria|GK|189|13 64 49 62 63 64 49 61 49 34 1 3 1 25|14 13 12 13 7 9 15 63 64 51 21 9 13 23 65 62 64 61 63
i252711|Abdi|Ali|Tunisia|LB LM|179|15 75 85 62 69 73 68 75 83 88 -1 3 3 32|69 73 44 41 62 63 69 82 71 76 65 68 70 67
i274536|Bombito|Moïse|Canada|CB|186|16 74 88 44 58 64 73 76 86 64 1 3 2 26|77 51 29 32 42 43 43 87 81 55 59 69 76 75
i273948|Oppong|Kojo Peprah|Ghana|CB|186|17 74 73 25 47 60 75 75 72 73 1 3 2 22|75 31 20 20 24 22 29 84 77 57 59 74 76 69
i272515|Mendy|Antoine|Senegal|CB RB DM|186|19 73 67 41 56 65 74 73 65 69 1 3 2 22|73 63 39 45 44 32 52 79 74 64 50 72 75 74
i250724|Ngoumou|Nathan|Cameroon|RM RW LM LW|179|21 72 87 70 64 71 33 63 83 69 1 2 3 26|46 64 47 66 68 69 68 69 67 67 60 17 31 46
i252059|Abdul Samed|Salis|Ghana|DM CM|179|23 72 55 49 63 67 71 73 55 74 1 2 2 26|67 48 34 45 45 51 49 71 72 56 70 71 71 75
i269164|Abdelmonem|Mohamed|Egypt|CB|186|24 72 56 40 61 59 73 70 60 49 1 3 2 27|77 56 24 44 38 34 56 83 77 61 67 71 74 75
i252960|Jansson|Isak|Sweden|LW ST AM LM|179|27 71 83 66 60 74 41 67 84 78 1 3 3 24|58 61 45 53 64 71 37 75 63 84 55 38 43 60
i74478|Camara|Issiaga|Guinea|DM CM|179|12 66 71 55 60 68 62 72 72 69 1 3 2 21|60 47 43 35 58 57 63 76 74 70 64 61 66 72
i75925|Everton Pereira||France|DM CM|179|14 64 54 51 56 60 61 62 54 63 1 3 2 19|53 45 37 41 55 50 42 56 59 57 63 61 67 70
i82740|Diallo|Zoumana|France|ST|179|18 64 77 61 45 62 24 65 75 54 1 3 2 21|61 37 38 56 56 64 52 82 81 58 38 16 22 34
i74480|Orakpo|Victor|Nigeria|ST LM AM LW|179|20 63 75 60 49 58 25 70 70 61 1 3 3 20|66 47 49 56 53 62 44 83 89 68 38 18 22 28
i82109|Mantsounga|Brad-Hamilton|Congo|CB|186|22 63 57 25 39 49 62 69 56 57 -1 2 2 18|59 31 22 36 20 22 32 68 75 48 34 58 68 69
i87422|Ponsot|Martin|France|GK|189|25 62 47 60 68 64 47 58 47 33 1 3 1 17|13 13 12 17 7 8 14 62 66 49 23 8 11 20 63 60 64 58 68`,
PSG: `i240225|Safonov|Matvey|Russia|GK|189|1 83 47 76 80 86 50 83 47 43 1 2 1 27|13 13 11 12 7 8 15 67 65 55 47 24 14 45 82 76 86 83 80
i252145|Nuno Mendes||Portugal|LB LM|179|3 89 94 77 80 86 84 80 94 85 -1 4 4 24|75 84 78 82 73 74 78 89 78 87 77 84 89 75
i256196|Pacho|Willian|Ecuador|CB|186|4 89 80 34 63 65 90 86 74 78 -1 3 2 24|84 46 38 39 29 30 47 90 89 63 69 88 93 86
i207865|Marquinhos||Brazil|CB|186|5 87 74 56 75 73 89 78 71 73 1 3 3 32|88 68 32 52 45 59 58 87 79 65 85 89 89 81
i235212|Hakimi|Achraf|Morocco|RB RM|179|2 88 92 79 81 82 82 81 89 95 1 4 3 27|71 84 80 68 77 80 78 85 75 78 73 85 85 77
i272834|João Neves||Portugal|CM DM|179|8 88 72 75 84 87 86 82 75 92 1 4 3 21|90 69 72 60 74 72 76 93 73 84 89 86 87 88
i255253|Vitinha||Portugal|CM DM|179|17 90 72 81 88 91 75 70 75 89 1 3 4 26|52 78 70 88 89 81 83 66 59 92 91 85 79 77
i226271|Fabián Ruiz||Spain|CM DM AM|179|6 86 60 77 83 82 77 73 61 83 -1 3 3 30|70 77 62 68 82 76 76 72 70 65 84 80 80 68
i247635|Kvaratskhelia|Khvicha|Georgia|LW RW LM RM|179|7 89 86 85 84 90 59 81 85 86 1 5 5 25|62 80 74 82 91 83 86 87 79 86 78 60 62 76
i231443|Dembélé|Ousmane|France|ST RW AM RM|179|10 90 90 89 83 93 55 70 93 75 -1 5 5 29|75 80 68 80 87 90 85 84 67 94 78 50 55 68
i271421|Doué|Désiré|France|RW LW CM RM|179|11 86 83 81 79 90 55 80 85 90 1 4 5 21|46 75 68 77 84 79 82 76 82 88 75 59 60 61
i251752|Chevalier|Lucas|France|GK|189|9 80 52 75 73 84 50 78 52 41 1 3 1 24|12 12 14 16 8 9 15 62 53 38 34 10 10 23 83 75 84 78 73
i264652|Barcola|Bradley|France|LW RW LM RM|179|13 85 92 76 78 84 39 67 89 75 1 4 4 23|69 81 64 59 75 78 80 79 64 88 64 39 39 60
i241461|Ferran Torres||Spain|ST LW LM|179|15 84 88 84 78 82 40 74 87 74 1 4 4 26|82 78 60 74 83 86 76 91 76 85 77 36 36 67
i270673|Zaïre-Emery|Warren|France|CM RB DM RM|179|16 83 79 71 78 81 79 85 80 93 1 4 3 20|66 68 53 59 72 70 66 84 85 75 83 84 85 76
i220814|Hernández|Lucas|France|CB LB LM|186|19 81 71 52 72 71 82 75 68 68 -1 2 2 30|80 78 39 43 47 49 61 82 73 69 66 80 84 89
i264862|Akliouche|Maghnes|France|AM RM CM RW|179|21 81 74 72 80 84 48 62 75 77 -1 3 4 24|46 78 67 70 72 74 81 63 58 84 76 48 52 54
i200458|Digne|Lucas|France|LB LM|179|23 80 66 68 79 76 78 73 65 78 -1 3 2 33|74 86 83 60 76 60 83 75 69 68 73 78 79 76
i258781|Zabarnyi|Illia|Ukraine|CB|186|24 80 77 37 65 64 81 80 68 72 1 3 2 24|77 55 40 41 34 33 36 86 85 63 76 79 82 77
i70004|Mayulu|Senny|France|CM ST DM AM|179|27 79 75 75 75 79 64 62 76 75 -1 5 3 20|58 63 54 58 72 76 74 69 57 75 79 73 69 58
i279709|Lucas Beraldo||Brazil|DM CB CM|179|12 79 64 45 71 68 80 75 60 65 -1 2 2 22|76 59 34 69 31 45 58 79 75 60 76 78 82 88
i258378|Godts|Mika|Belgium|LW LM|179|14 78 83 72 71 84 42 65 82 82 1 3 4 21|45 68 54 66 67 75 73 68 64 85 66 37 52 43
i74449|Mbaye|Ibrahim|Senegal|RW LW RM LM|179|18 76 90 70 64 80 28 52 92 61 1 3 3 18|39 65 49 56 64 68 59 59 48 88 54 24 29 47
i230767|Renato Sanches||Portugal|CM DM|179|20 75 70 69 75 78 70 72 72 52 1 4 4 29|58 74 66 68 75 60 69 76 77 73 76 73 71 82
i80674|Dro Fernández||Spain|CM AM DM|179|22 73 70 57 71 77 55 55 69 62 1 3 3 18|36 56 44 52 62 58 65 47 46 73 75 65 63 72
i86857|Longoni|Alessandro|Italy|GK|189|25 65 44 62 65 68 50 63 44 37 1 3 1 18|11 10 12 15 6 10 16 61 67 38 33 15 14 32 67 62 68 63 65`,
REN: `i204883|Samba|Brice|France|GK|189|1 81 49 81 81 83 53 80 49 37 -1 3 1 32|15 10 13 15 10 9 14 73 78 39 45 18 14 26 78 81 83 80 81
i261616|Merlin|Quentin|France|LB LM|179|3 77 74 59 75 76 72 66 76 81 -1 2 3 24|61 80 71 55 68 49 74 70 56 74 71 71 77 69
i254121|Cresswell|Charlie|England|CB|186|4 78 56 31 52 59 79 77 54 68 1 3 2 24|83 36 30 41 23 23 41 83 80 35 62 76 80 80
i251380|Brassier|Lilian|France|CB|186|5 76 67 37 63 69 76 76 64 71 -1 2 2 26|76 61 40 45 28 32 55 83 78 60 63 73 79 75
i212138|Frankowski|Przemysław|Poland|RB RM|179|2 76 87 70 74 75 69 71 85 79 1 3 3 31|57 76 62 76 72 68 71 76 67 74 72 73 70 69
i208787|Thomasson|Adrien|France|CM DM|179|6 81 57 74 82 80 71 75 62 94 1 4 3 32|61 83 70 68 75 74 78 68 65 77 82 75 78 78
i223874|Rongier|Valentin|France|DM CM|179|10 80 60 66 75 78 74 78 67 87 1 4 3 31|53 68 55 65 68 62 62 69 75 77 80 79 80 76
i259191|Al Tamari|Mousa|Jordan|LM RM LW RW|179|8 77 89 71 68 81 56 70 88 80 -1 4 3 29|39 70 58 62 69 71 74 67 67 93 58 63 60 66
i235973|Szymański|Sebastian|Poland|CM AM RM DM|179|11 77 77 74 79 76 61 66 79 83 -1 2 3 27|58 79 74 54 75 74 82 69 56 85 78 64 65 70
i231102|Blas|Ludovic|France|RM AM RW CM|179|17 76 70 77 76 79 58 63 76 68 -1 2 4 28|56 72 69 81 80 74 77 71 63 77 74 66 64 55
i70415|Lepaul|Estéban|France|ST|179|9 81 76 83 61 78 39 71 77 85 1 3 3 26|80 43 58 80 76 85 66 85 71 72 50 37 34 51
i228255|Lemaître|Nicolas|France|GK|189|13 70 34 69 67 70 33 69 34 29 -1 2 1 29|23 22 14 22 15 17 19 45 30 24 19 26 11 19 71 69 70 69 67
i243631|Camara|Mahdi|France|CM DM AM|179|15 77 74 67 73 77 76 78 69 88 1 2 3 28|69 63 47 55 67 68 67 76 74 75 77 79 78 76
i216320|Fofana|Seko|Côte d Ivoire|CM DM|179|16 76 68 76 73 75 71 79 64 75 1 4 3 31|58 62 62 56 80 73 72 74 82 73 74 73 75 76
i252512|Rouault|Anthony|France|CB|186|19 76 58 30 61 61 77 74 60 69 1 3 2 25|78 47 35 43 24 25 44 82 76 60 74 76 77 73
i253121|Soumaré|Issa|Senegal|LM ST LW|179|7 75 83 68 68 75 37 62 83 72 1 2 3 25|82 71 48 68 68 68 60 87 62 78 61 30 35 41
i242907|Reynolds|Bryan|United States|RB RM RW|179|21 74 69 47 67 72 69 75 71 86 1 3 2 25|65 74 34 54 42 47 58 76 73 70 68 69 70 66
i257946|Seidu|Alidu|Ghana|CB RB RM|186|23 74 62 43 61 70 75 68 64 58 1 3 2 26|71 66 31 37 41 35 55 75 70 63 61 76 75 75
i71114|Cissé|Djaoui|France|CM DM|179|24 73 62 69 69 75 68 68 65 75 1 3 3 22|61 60 54 48 78 66 53 70 70 63 72 69 73 53
i236518|Nordin|Arnaud|France|RM LM RW LW|179|27 73 76 70 70 74 38 62 78 67 -1 5 3 28|68 70 50 58 71 71 69 77 67 76 69 34 32 41
i73192|Aït Boudlal|Abdelhamid|Morocco|CB|186|12 73 73 34 55 58 73 74 66 65 1 3 2 20|75 40 32 43 23 28 51 83 81 47 65 68 75 67
i271248|Mayenda|Eliezer|Spain|ST RM RW|179|14 72 81 71 63 70 33 67 83 67 -1 2 2 21|70 63 55 65 68 72 65 80 68 71 55 30 30 59
i279557|Nagida|Mahamadou|Cameroon|LB RB LM RM|179|18 70 77 46 59 72 66 56 75 62 -1 2 3 21|50 64 32 48 44 40 67 60 51 78 49 66 72 58
i79690|Gonçalo Oliveira||Portugal|CB|186|20 65 59 37 50 58 64 70 61 63 -1 2 2 20|68 41 27 39 34 33 38 71 70 53 56 59 65 76
i276787|Sishuba|Ayanda|Belgium|AM LW CM|179|22 63 68 59 58 71 32 38 76 33 1 4 4 21|41 57 58 60 59 58 66 44 35 89 52 32 32 48`,
RCS: `i258485|Jörgensen|Filip|Denmark|GK|189|1 77 48 76 72 78 47 77 48 35 1 3 1 24|12 10 11 11 10 11 12 64 62 55 47 13 13 25 77 76 78 77 72
i229984|Chilwell|Ben|England|LB LM|179|3 77 68 60 77 74 76 69 69 64 -1 3 3 29|68 81 70 55 50 57 77 73 69 67 77 76 77 72
i276377|Høgsberg|Lucas|Denmark|CB|186|4 74 66 31 61 64 75 72 65 67 1 3 2 20|70 55 27 35 32 29 39 75 74 64 68 75 77 72
i261647|Omobamidele|Andrew|Republic of Ireland|CB|186|5 74 68 27 52 58 75 75 65 67 1 3 2 24|75 25 15 25 16 24 36 83 81 52 62 74 77 70
i275208|Doué|Guéla|Côte d Ivoire|RB CB DM|179|2 78 72 52 71 72 76 78 65 77 1 3 3 23|73 73 42 45 48 49 59 81 80 65 72 76 79 75
i279702|El Mourabet|Samir|Morocco|CM DM|179|8 75 59 65 67 74 71 65 57 78 -1 2 3 20|56 48 45 46 68 58 48 63 64 59 74 76 75 54
i257090|Doukouré|Ismaël|France|CB DM CM|186|6 77 62 42 63 66 77 77 58 73 1 3 2 23|76 45 22 37 43 33 45 81 80 55 72 76 79 75
i256782|Nanasi|Sebastian|Sweden|AM LM CM LW|179|10 75 67 65 73 79 32 63 77 78 1 3 4 24|37 63 65 59 65 66 68 59 58 85 75 32 25 58
i271940|Godo|Martial|Côte d Ivoire|LM LW|179|11 76 85 66 68 81 37 58 91 68 1 4 3 23|53 73 47 55 55 69 67 76 53 90 59 35 32 53
i273748|Panichelli|Joaquín|Argentina|ST|179|9 79 69 81 63 73 28 82 63 84 1 3 3 23|84 55 59 78 75 83 66 88 86 62 56 11 16 70
i245541|Reyna|Giovanni|United States|AM RM CM RW|179|7 73 62 71 72 77 38 66 70 63 1 2 4 23|49 70 64 50 73 71 78 66 72 78 70 39 37 55
i278112|Piekutowski|Miłosz|Poland|GK|189|13 65 31 64 62 65 33 65 31 27 1 4 1 20|12 12 12 12 9 6 10 55 60 32 21 13 11 25 67 64 65 65 62
i273028|Del Blanco|Mateo|Argentina|LB LM|179|15 74 85 64 67 71 68 80 91 93 -1 3 3 22|61 69 66 50 65 62 70 87 81 83 65 65 72 59
i70017|Yassine|Gessime|Morocco|RM LM RW LW|179|16 73 65 63 70 81 40 46 70 60 -1 2 4 20|42 72 53 51 63 65 77 43 34 91 63 48 41 57
i77636|Coulibaly|Karim|Germany|CB|186|17 73 65 37 55 58 75 71 61 67 -1 3 2 19|68 47 25 33 25 37 40 73 73 63 68 74 79 68
i271721|Diop|Pape Demba|Senegal|CM DM|179|19 72 76 62 69 71 71 68 76 70 1 3 2 22|65 60 45 48 65 65 63 75 64 66 71 70 72 72
i261495|Coulibaly|Soumaïla|France|CB|186|21 72 83 36 54 64 69 77 77 69 -1 3 2 22|71 34 25 30 35 30 36 88 81 65 72 71 71 76
i277561|Amo-Ameyaw|Samuel|England|RM AM RW CM|179|23 72 77 60 69 76 30 46 78 63 -1 3 3 20|45 63 49 52 58 64 60 52 40 82 68 28 32 36
i70020|Amougou|Mathis|France|CM DM|179|24 71 67 57 69 73 68 67 67 70 1 3 3 20|56 57 45 45 57 57 60 67 65 75 69 72 72 67
i269262|Oyedele|Maxi|Poland|CM DM|179|27 71 67 59 67 73 68 65 68 59 1 3 3 21|58 53 49 37 61 58 58 68 67 70 71 72 73 68
i257612|Mara|Sékou|France|ST|179|12 71 76 68 53 70 26 67 77 65 1 3 3 24|73 40 41 64 63 70 48 85 73 69 46 22 23 49
i71477|Diogo Sousa||Portugal|DM CM|179|14 70 58 56 65 68 68 61 53 62 -1 3 2 20|51 52 52 56 68 45 58 55 56 57 72 68 70 74
i269003|Sylla|Abakar|Côte d Ivoire|CB|186|18 70 65 30 56 68 69 71 64 58 -1 3 2 23|72 40 28 42 25 19 48 78 73 70 63 68 70 79
i73238|Mitchell|Jeyland|Costa Rica|CB RB|186|20 70 78 33 41 46 69 72 76 44 1 2 2 21|77 33 33 43 29 29 29 92 81 71 46 67 70 79
i74102|Baldé|Fábio|Portugal|LW RW LM RM|179|22 68 88 59 61 69 32 64 87 71 1 2 3 21|45 65 44 48 49 63 64 69 64 70 58 28 35 52`,
FCL: `i206003|Mvogo|Yvon|Switzerland|GK|189|1 77 43 77 74 80 42 73 43 28 1 3 1 32|24 13 20 20 14 10 14 71 74 58 22 13 18 37 78 77 80 73 74
i72100|Kouassi|Arsène|Burkina Faso|LB LM|179|3 77 88 56 73 74 70 74 88 81 -1 3 3 21|65 80 73 41 59 52 72 80 67 66 65 70 71 79
i245410|Talbi|Montassar|Tunisia|CB|186|4 75 54 30 47 57 76 78 54 71 1 3 2 28|77 27 35 41 25 23 29 82 82 60 52 72 79 76
i271075|Adjei|Nathaniel|Ghana|CB|186|5 70 76 25 48 59 70 71 74 63 1 3 2 24|69 38 25 33 21 22 21 81 76 57 56 66 74 68
i229194|Georgen|Alec|France|RB LB DM RM|179|2 71 80 50 62 74 65 68 79 86 1 3 2 27|58 73 44 48 43 51 56 73 65 81 64 65 63 53
i265544|Le Bris|Théo|France|RM LM RB LB|179|8 74 77 59 71 73 67 55 79 76 1 3 3 23|64 65 48 52 49 62 58 62 39 63 76 64 73 66
i69997|Avom Ebong|Arthur|Cameroon|CM DM|179|6 75 71 62 70 75 70 74 72 90 1 2 3 21|56 61 44 40 63 59 55 70 68 72 75 69 78 71
i276594|Cadiou|Noah|France|CM DM|179|10 74 66 67 69 72 70 84 67 90 1 2 2 27|75 65 48 66 68 66 42 86 89 58 75 69 69 63
i276007|Katseris|Panos|Greece|RM RB|179|11 70 79 60 65 70 61 70 79 82 1 4 3 25|54 69 48 57 60 60 63 71 66 72 64 63 64 64
i253181|Tosin|Aiyegun|Benin|ST AM|179|9 72 87 72 60 72 38 77 87 74 1 4 3 28|63 62 48 67 72 72 61 86 80 83 58 37 37 73
i277216|Bamba|Mohamed|Côte d Ivoire|ST|179|7 70 78 68 58 70 29 71 78 70 1 3 3 24|72 52 51 67 70 67 58 85 73 76 52 21 25 66
i224442|Kamara|Bingourou|Senegal|GK|189|13 69 37 69 64 69 39 68 37 32 1 3 1 29|20 12 16 22 19 12 13 69 77 28 15 20 15 17 70 69 69 68 64
i230686|Makengo|Jean-Victor|France|AM CM|179|15 74 64 70 73 75 74 69 68 73 -1 3 3 28|66 70 60 62 71 68 65 71 67 66 71 71 79 69
i258972|Touré|Isaak|France|CB|186|16 70 61 30 50 54 67 82 54 65 -1 3 2 23|65 42 24 41 19 29 38 78 93 50 47 67 69 78
i259215|Mendy|Formose|Senegal|CB RB|186|17 68 72 37 54 58 67 73 66 67 1 3 2 25|69 56 30 39 40 35 47 78 78 60 56 67 68 68
i197641|Leroy|Benjamin|France|GK|189|19 67 46 66 66 67 46 68 46 28 1 3 1 37|12 12 19 22 11 13 11 48 40 37 14 15 12 25 62 66 67 68 66
i271507|Sylla|Dembo|Guinea|RM RB|179|21 67 79 56 60 67 65 71 88 75 1 3 3 23|59 65 40 39 50 62 56 79 69 80 57 67 68 70
i79547|Faye|Souleymane|Senegal|LW RW LM RM|179|23 67 81 61 60 70 39 64 80 61 1 3 3 23|48 63 45 68 57 61 56 68 68 84 55 28 36 58
i261360|Mbamba|Noah|Belgium|DM CM CB|179|24 67 71 37 55 66 66 72 65 68 1 3 2 21|64 31 28 26 50 25 25 76 76 69 65 65 68 68
i78765|Bernardeau|Gabin|France|AM RM CM RW|179|27 67 66 60 65 71 29 59 66 57 -1 3 3 20|25 59 48 46 65 59 65 51 65 70 67 15 46 49
i250822|Fadiga|Bandiougou|France|CM AM DM|179|12 64 62 53 62 70 57 47 65 52 1 3 3 25|48 52 47 50 58 50 58 44 38 79 66 61 63 65
i75252|Hatchi|Jérémy|France|LM RM LW RW|179|14 64 78 54 58 64 27 49 80 58 1 2 3 21|40 60 40 55 44 61 46 51 46 74 58 15 35 44
i75059|Genton|Enzo|France|CB|186|18 63 65 42 47 49 64 60 66 58 1 3 2 20|67 45 26 41 43 38 56 69 61 46 48 60 66 60
i82993|Daniel Semedo||Portugal|AM CM|179|20 61 75 46 61 65 38 43 78 40 1 3 3 22|39 54 38 46 45 48 52 49 45 77 65 39 44 38`,
MAR: `i239559|de Lange|Jeffrey|Holland|GK|189|1 74 58 72 74 73 56 74 58 26 1 3 1 28|12 13 14 18 5 6 10 54 51 40 44 7 14 17 73 72 73 74 74
i210736|Emerson Palmieri||Italy|LB LM|179|3 77 71 63 75 76 74 71 73 79 -1 2 3 32|66 78 78 55 75 52 81 74 68 69 73 76 75 67
i244749|Aguerd|Nayef|Morocco|CB|186|4 80 75 50 66 65 81 81 68 76 -1 3 2 30|80 48 41 48 54 40 55 86 83 57 75 81 81 80
i242835|Balerdi|Leonardo|Argentina|CB|186|5 79 74 46 65 69 80 79 65 69 1 3 2 27|77 42 32 57 56 34 39 84 81 62 81 78 81 84
i241496|Weah|Timothy|United States|RM RB|179|2 78 87 75 72 77 68 67 86 77 1 3 3 26|67 75 53 60 74 74 74 76 59 86 72 66 69 73
i213648|Højbjerg|Pierre-Emile|Denmark|DM CM|179|8 80 49 71 75 74 76 82 52 88 1 3 3 31|65 68 74 56 75 68 70 71 78 58 78 81 79 86
i201455|Kondogbia|Geoffrey|Central African Republic|DM CB CM|179|6 76 58 66 70 70 77 80 55 72 -1 3 3 33|71 62 58 56 70 63 64 79 85 62 74 76 79 77
i271400|Igor Paixão||Brazil|LM LW|179|10 79 87 78 75 80 32 70 86 76 1 3 4 26|75 75 67 64 82 78 84 91 68 81 71 22 37 62
i251806|Timber|Quinten|Holland|CM DM AM|179|11 79 76 77 75 79 74 83 86 79 1 3 3 25|65 67 58 60 82 74 72 87 85 81 76 78 76 80
i232097|Harit|Amine|Morocco|LM CM LW DM|179|9 74 75 64 71 79 59 57 80 73 1 3 5 29|55 70 67 73 62 63 75 63 46 83 70 65 60 62
i240753|Gouiri|Amine|Algeria|ST AM|179|7 80 77 82 77 81 45 71 79 76 1 3 4 26|68 77 76 78 80 85 79 79 71 80 69 44 41 61
i278095|Van Neck|Jelle|Belgium|GK|189|13 63 25 60 55 66 28 57 25 23 1 3 1 22|20 14 14 12 5 8 12 56 63 30 27 10 11 24 66 60 66 57 55
i240507|Gomes|Angel|England|AM DM CM|179|15 75 71 70 74 78 72 60 75 70 1 4 4 26|62 66 68 72 69 70 70 66 50 87 75 73 75 71
i246297|Abdelli|Himad|Algeria|AM CM DM|179|16 75 59 72 76 77 59 71 66 74 1 3 4 26|63 73 71 75 74 68 75 73 73 71 74 59 64 63
i268131|Egan-Riley|CJ|England|CB|186|17 75 80 32 61 66 74 79 76 74 1 3 2 23|72 54 27 42 23 28 59 88 82 54 73 72 73 74
i264401|Meïté|Bamo|Côte d Ivoire|CB|186|19 75 61 33 51 58 76 75 53 68 1 3 2 24|75 41 28 42 28 26 43 76 76 34 49 72 79 79
i211784|Maupay|Neal|France|ST|179|21 74 70 74 68 74 42 70 73 67 1 3 3 30|76 65 55 78 68 75 64 82 68 76 59 26 55 76
i243009|Cornelius|Derek|Canada|CB|186|23 74 66 45 55 59 71 84 61 70 -1 2 2 28|76 34 56 32 57 27 46 87 89 61 63 73 71 88
i223143|Garcia|Ulisses|Switzerland|LB LM|179|24 73 77 49 64 70 70 66 76 67 -1 2 3 30|57 73 36 34 59 45 67 72 66 74 61 70 70 64
i256669|Moumbagna|Faris Pemi|Cameroon|ST|179|27 71 83 71 57 65 28 68 79 55 -1 3 2 26|70 52 48 63 63 74 53 76 76 68 46 20 25 64
i78424|Nnadi|Tochukwu|Nigeria|DM CM|179|12 70 69 52 66 61 69 71 72 78 1 3 2 23|62 67 57 48 56 49 60 72 63 73 68 68 70 80
i72020|Abdallah|Keyliane|France|RM ST RW|179|14 66 77 60 58 67 27 52 72 60 -1 2 3 20|58 57 49 47 53 65 63 63 51 69 52 18 26 41
i82083|Mmadi|Tadjidine|France|LM AM LW|179|18 64 71 50 58 66 40 52 73 51 1 4 3 19|49 53 47 53 33 57 50 54 49 63 57 39 47 58
i85290|Kamissoko|Nouhoum|Mali|DM CM|179|20 64 57 40 59 57 62 58 56 54 1 3 2 21|54 44 41 52 36 37 40 57 58 54 62 72 63 64
i245854|Vermot|Théo|France|GK|189|22 60 26 57 61 64 24 56 26 25 1 2 1 29|11 12 13 16 7 6 11 53 63 33 28 11 13 26 62 57 64 56 61`,
BRS: `i247611|Selvik|Egil|Norway|GK|189|1 70 20 69 66 70 19 69 20 22 -1 2 1 29|11 10 13 19 6 5 13 48 52 35 38 7 11 26 70 69 70 69 66
i263908|Locko|Bradley|France|LB LM|179|3 75 73 50 63 71 74 67 69 67 -1 2 2 24|68 71 42 49 54 47 60 72 66 67 58 75 75 68
i215410|Chardonnet|Brendan|France|CB|186|4 76 41 45 54 60 78 76 40 66 1 3 2 31|78 45 35 65 35 46 38 77 82 55 62 78 78 71
i222286|Lloris|Gautier|France|CB|186|5 75 35 36 54 56 76 78 34 71 -1 3 2 31|81 44 28 39 35 29 36 78 84 52 60 76 76 72
i204105|Lala|Kenny|France|RB RM|179|2 75 71 61 72 72 73 72 66 75 1 3 3 34|68 73 75 75 54 59 75 74 71 65 70 73 76 72
i244480|Magnetti|Hugo|France|DM CM|179|8 76 40 59 69 75 70 77 44 81 1 3 3 28|50 53 47 46 72 48 59 60 74 60 77 74 75 82
i252541|Chotard|Joris|France|DM CM|179|6 73 61 57 72 74 68 74 64 89 1 4 3 24|58 68 57 55 58 55 66 67 66 77 73 70 71 75
i237960|Mama Baldé||Guinea-Bissau|LW ST LM|179|10 73 91 71 65 72 49 75 85 74 1 3 3 30|73 68 49 67 67 71 73 88 74 80 59 47 52 73
i267702|Doumbia|Kamory|Mali|AM CM|179|11 75 67 70 71 78 59 49 69 70 1 3 3 23|68 63 53 58 75 69 64 57 34 82 72 59 60 59
i231612|Del Castillo|Romain|France|RM RW|179|9 76 82 72 75 79 41 66 79 70 -1 3 3 30|63 75 70 82 76 68 82 74 61 90 72 35 47 69
i219733|Ajorque|Ludovic|France|ST|179|7 77 64 76 62 68 46 85 50 71 -1 3 3 32|81 50 51 69 68 79 57 79 94 46 48 39 45 82
i237133|Cagnon|Romain|France|GK|189|13 60 31 59 54 61 27 58 31 20 1 2 1 29|15 11 11 12 7 6 14 58 70 32 28 14 14 28 61 59 61 58 54
i227234|Tousart|Lucas|France|DM CM AM|179|15 73 59 55 63 68 73 79 51 78 1 3 2 29|75 56 45 48 62 47 39 78 80 59 69 73 76 79
i271689|Mboup|Pathé|Senegal|LM ST LW|179|16 70 86 65 60 73 27 58 90 74 1 3 3 22|32 67 38 63 60 67 54 62 59 86 55 18 38 32
i76035|Le Guen|Raphaël|France|CB|186|17 70 61 28 47 50 70 71 55 51 1 2 2 20|72 39 28 32 23 26 38 79 80 40 50 69 74 70
i77829|Makalou|Hamidou|Mali|DM CM|179|19 68 58 55 60 72 67 54 63 64 1 3 2 20|48 46 43 47 57 53 53 49 46 78 65 67 70 64
i279573|Zogbé|Luck|Côte d Ivoire|RB LB|179|21 68 63 34 53 61 67 62 69 69 1 3 2 21|55 65 27 36 27 32 54 64 59 58 43 65 72 58
i260235|Diambou|Mamady|Mali|DM CM|179|23 65 74 52 58 67 62 67 78 76 1 3 3 23|56 48 40 38 58 48 38 69 58 83 63 60 65 77
i278926|Nonge|Joseph|Belgium|CM AM LM LW|179|24 65 66 52 64 70 62 58 64 60 1 4 3 21|64 58 51 54 55 45 66 65 56 72 62 64 64 58
i76730|Bourgault|Justin|France|LB LM|179|27 65 61 43 54 59 62 67 68 69 -1 2 2 20|65 65 38 48 33 35 70 71 68 57 38 59 68 63
i264512|Camblan|Axel|France|RM RW|179|12 64 80 57 61 67 41 39 85 38 1 3 3 23|48 56 49 52 51 61 59 52 34 90 61 38 48 47
i74489|Kanté|Ibrahim|France|RM RW|179|14 59 74 53 53 62 29 47 76 43 -1 2 3 19|37 52 39 43 47 54 52 52 53 71 48 27 32 36`,
ANG: `i199482|Lopes|Anthony|Portugal|GK|189|1 75 60 71 64 79 58 72 60 36 -1 2 1 35|16 19 14 16 18 18 15 74 73 67 31 25 15 45 75 71 79 72 64
i271061|Ekomié|Jacques|Gabon|LB LM|179|3 73 75 32 60 67 69 70 78 83 -1 3 2 23|61 68 34 42 30 29 59 74 64 59 58 67 74 70
i234515|Lefort|Jordan|Mauritania|CB|186|4 76 65 26 65 66 77 77 64 82 -1 3 2 33|75 64 33 37 27 22 46 80 76 56 69 78 77 72
i258439|Camara|Ousmane|Mali|CB|186|5 75 47 50 60 58 74 80 37 68 1 3 2 23|74 42 45 43 46 48 51 76 89 37 66 73 78 74
i273835|Raolisoa|Lilian|France|RB RM|179|2 74 77 54 63 72 71 63 75 77 1 3 2 26|66 67 44 49 51 58 48 71 57 64 52 66 76 59
i224444|Belkebla|Haris|Algeria|DM CM|179|8 75 43 49 71 71 70 75 51 93 1 3 3 32|55 63 64 55 51 41 56 62 67 59 75 69 75 77
i269729|Belkhdim|Yassin|Morocco|CM DM RM AM|179|6 73 55 59 70 71 71 72 55 92 1 3 2 24|57 62 53 56 56 60 63 62 62 72 75 72 75 72
i273666|Sbaï|Amine|Morocco|LM ST LW|179|10 73 77 68 66 78 32 57 77 76 1 3 3 25|38 68 64 56 65 68 70 58 56 86 56 30 37 34
i269725|Mouton|Louis|France|AM CM DM|179|11 73 71 55 70 77 64 73 74 87 1 3 3 24|54 60 46 45 55 54 58 70 70 74 74 64 70 65
i228591|Arcus|Carlens|Haiti|RB RM|179|9 74 79 44 68 68 69 77 76 82 1 2 2 30|63 70 39 43 40 38 64 80 77 68 66 70 73 71
i78295|Peter|Prosper|France|ST|179|7 72 72 71 56 69 38 70 69 72 1 3 3 19|73 41 47 70 67 73 48 83 80 66 51 32 41 37
i257395|Zinga|Melvin|France|GK|189|13 66 24 67 69 70 24 65 24 28 -1 2 1 24|12 14 11 19 5 7 14 41 42 33 38 13 14 37 66 67 70 65 69
i229158|van den Boomen|Branco|Holland|CM DM|179|15 73 43 72 80 68 62 72 55 70 1 4 3 31|61 81 80 81 74 69 81 69 73 55 82 54 66 75
i272668|El Ouazzani|Amine|Morocco|ST|179|16 72 70 70 61 69 20 73 71 78 -1 2 3 25|71 62 52 69 64 74 51 83 76 62 45 13 17 57
i275878|Biumla|Emmanuel|France|CB|186|17 70 62 45 53 59 71 70 54 67 1 3 2 21|67 39 33 45 38 46 44 71 75 53 55 72 74 62
i251191|Allevinah|Jim|Gabon|RM LM RB LB|179|19 69 80 68 64 71 47 49 82 64 1 4 3 31|43 70 61 54 72 67 73 51 42 75 49 46 53 48
i70005|Bermont|Anthony|France|LM LW|179|21 68 74 54 63 71 50 56 75 75 1 3 3 21|49 62 49 57 52 59 56 56 49 76 60 44 56 50
i81849|Djibirin|Harouna|Cameroon|RM RW|179|23 68 77 60 63 70 33 50 83 67 -1 2 3 19|46 63 42 57 51 65 56 55 44 84 59 38 36 40
i74442|Kalulu|Joseph|France|LB LM|179|24 67 92 40 54 59 58 74 91 87 -1 3 2 21|51 66 40 39 32 44 53 79 75 80 44 57 62 52
i75423|Louër|Marius|France|RB CB|179|27 67 68 34 56 59 65 66 67 67 1 3 2 19|58 63 35 39 40 25 47 67 66 57 53 67 69 64
i260590|Simbakoli|Usman|Central African Republic|ST|179|12 66 82 67 48 59 28 67 81 59 -1 3 2 24|59 41 48 63 64 69 46 82 77 57 41 29 25 47
i70541|Pona|Oumar|Mali|GK|189|14 62 38 63 57 63 40 59 38 30 1 2 1 20|11 12 12 16 8 8 13 60 70 33 28 15 15 28 62 63 63 59 57
i85229|Diatta|Bané|France|DM CM|179|18 60 66 42 55 61 57 62 68 66 1 3 3 18|54 47 38 52 45 37 48 60 58 64 54 59 61 66`,
HAC: `i220820|Diaw|Mory|Senegal|GK|189|1 74 44 72 71 75 43 73 44 29 1 2 1 33|22 17 19 29 17 19 18 74 82 33 25 18 19 29 75 72 75 73 71
i265195|Jelert Kristensen|Elias|Denmark|RB LB RM LM|179|3 72 84 57 68 73 67 62 83 76 1 3 3 23|46 68 52 54 52 57 64 62 50 82 70 66 71 76
i247264|Seko|Ayumu|Japan|CB DM CM|186|4 74 64 42 66 70 74 78 67 89 1 2 2 26|73 57 41 44 53 30 56 79 73 60 70 72 77 75
i188538|Sasso|Vincent|France|CB|186|5 73 32 27 52 54 73 81 31 74 1 3 2 35|78 47 26 41 21 22 37 77 86 31 62 68 72 78
i257406|Doucouré|Fodé|Mali|RM RB RW|179|2 71 86 59 65 70 64 65 84 77 1 3 3 25|63 68 45 47 54 61 54 76 60 86 62 65 65 59
i72374|Zouaoui|Yanis|France|LB LM|179|8 72 61 53 69 71 69 66 67 73 -1 3 2 28|61 75 68 43 52 51 72 68 62 68 61 69 73 66
i251926|Ndiaye|Rassoul|Senegal|CM DM AM|179|6 74 66 61 74 75 70 72 74 76 1 3 2 24|63 73 44 47 62 59 68 74 69 74 74 72 72 73
i269184|Mwanga|Junior|France|DM CM|179|10 72 63 51 62 68 71 73 66 78 1 3 2 23|69 39 32 52 49 53 45 75 74 61 68 71 73 65
i257270|Pembélé|Timothée|France|RB CB RM|179|11 70 78 49 63 71 66 62 77 66 1 3 2 23|64 66 41 45 43 48 53 74 60 77 59 66 68 59
i218066|Samatta|Ally|Tanzania|ST|179|9 71 72 69 62 66 37 72 68 67 1 4 3 33|74 60 57 60 67 68 65 80 74 67 52 28 34 69
i235161|Maja|Josh|Nigeria|ST|179|7 70 75 70 62 70 28 66 72 71 1 3 3 27|65 51 56 70 69 70 65 74 68 71 56 14 22 52
i223150|Mpasi|Lionel|Congo DR|GK|189|13 73 45 70 69 78 45 70 45 21 1 3 1 32|40 17 21 32 18 19 25 73 68 35 37 18 12 21 72 70 78 70 69
i271252|Ebonog|Simon|France|CM DM|179|15 71 68 60 70 71 68 65 70 66 1 3 2 22|64 69 46 53 64 57 63 70 64 66 72 69 69 67
i262236|Richardson|Amir|Morocco|CM DM|179|16 71 65 63 67 72 65 69 63 66 -1 3 3 24|54 54 46 46 62 62 66 67 71 67 70 68 67 70
i264245|Mizuta|Kaito|Japan|AM LM CM LW|179|17 68 74 65 63 72 47 59 73 73 1 4 3 26|47 57 58 63 60 66 57 60 56 83 60 43 50 49
i253074|Kyeremeh|Godson|France|RM LM ST RW|179|19 68 84 65 61 71 36 42 90 57 1 4 3 26|49 66 56 63 58 67 59 55 34 80 57 29 41 38
i247519|Mambimbi|Félix|Switzerland|ST LM RM AM|179|21 67 86 64 56 72 26 54 86 53 1 4 3 25|57 54 42 67 59 65 48 70 54 87 51 24 22 51
i87154|Nakamura|Sota|Japan|ST LM LW|179|23 67 77 65 57 73 22 54 75 57 1 3 3 23|59 48 52 59 63 69 56 68 58 82 55 17 22 38
i77826|Zagadou|Stephan|France|CB|186|24 67 61 36 48 51 68 62 55 45 1 3 2 17|72 41 30 38 31 36 43 73 69 48 47 64 71 63
i81595|Koffi|Enzo|France|LB LM|179|27 65 76 45 57 62 59 57 78 64 -1 3 3 20|54 63 37 48 46 43 56 66 56 78 55 57 66 48
i279632|Bouneb|Ismaïl|France|AM CM|179|12 64 68 56 62 69 38 51 72 59 1 3 3 20|43 58 56 55 49 59 67 50 49 73 57 37 42 47
i278093|Bentoumi|Mokrane|France|AM RM CM RW|179|14 64 69 57 60 72 38 46 72 61 -1 3 3 21|42 56 56 52 54 58 64 43 37 83 55 29 39 48
i77111|Tincres|Joan|France|ST|179|18 64 81 60 49 68 23 56 82 58 1 3 3 20|60 44 47 58 53 66 48 77 65 84 39 21 22 28
i71265|Argney|Paul|France|GK|189|20 63 44 60 60 64 44 60 44 27 1 2 1 20|11 14 13 17 9 7 16 49 47 43 31 9 13 22 65 60 64 60 60
i73624|Mosengo|Daren|France|CM DM|179|22 63 52 53 61 63 59 56 53 48 1 2 2 20|54 51 48 47 50 52 54 56 59 58 66 61 63 60
i73625|Zohouri|Guy Noël|Côte d Ivoire|CM DM|179|25 61 52 52 62 60 57 55 51 35 1 2 2 19|51 51 47 49 49 51 53 56 62 57 65 60 62 61`,
TFC: `i265526|Restes|Guillaume|France|GK|189|1 78 38 75 80 80 40 78 38 39 -1 3 1 21|12 17 13 15 7 9 13 62 65 38 48 13 16 22 79 75 80 78 80
i86231|Tapé|Christ|Côte d Ivoire|LB CB|179|3 65 78 55 58 64 60 69 76 71 -1 3 2 20|58 60 49 44 54 53 58 74 69 72 56 58 62 67
i235244|Nicolaisen|Rasmus|Denmark|CB|186|4 76 46 41 56 60 76 80 38 72 -1 3 2 29|80 39 32 36 34 41 38 78 84 54 69 72 78 78
i242195|McKenzie|Mark|United States|CB|186|5 75 77 36 51 66 75 78 73 76 1 5 2 27|69 25 24 30 40 37 26 81 80 70 68 74 77 75
i72099|Messali|Rafik|Algeria|RB RM RW|179|2 70 77 41 63 66 66 64 76 68 1 3 2 23|57 62 38 39 29 42 59 71 63 61 59 67 67 59
i71174|Jørgensen|Thomas|Denmark|CM DM|179|8 72 70 65 69 71 65 62 69 71 -1 3 2 20|59 59 57 55 65 68 56 65 57 63 72 66 66 63
i242534|Cásseres Jr|Cristian|Venezuela|DM CM|179|6 76 77 64 69 73 76 77 78 86 1 4 3 26|64 62 69 48 67 64 72 78 71 74 69 76 79 79
i235022|Schmidt|Niklas|Germany|CM AM DM|179|10 71 55 69 73 72 60 68 50 60 1 5 3 28|48 73 71 59 74 64 70 62 78 62 72 55 67 53
i252937|Gboho|Yann|France|LW AM LM ST|179|11 77 79 70 71 82 36 65 81 77 1 3 4 25|53 66 58 62 66 73 80 70 61 87 61 30 38 59
i269719|Hidalgo|Santiago|Argentina|RW RM ST|179|9 73 77 70 69 75 35 71 78 70 -1 2 3 21|74 66 58 58 67 72 72 85 72 81 66 32 27 65
i237936|Dønnum|Aron|Norway|RM LM RW LW|179|7 76 81 68 72 77 52 74 84 85 -1 3 4 28|53 69 66 77 65 68 71 75 71 85 69 59 47 68
i73487|Niflore|Mathys|France|GK|189|13 69 37 68 72 72 39 67 37 32 1 3 1 19|13 13 10 14 9 9 14 54 54 38 26 8 13 26 70 68 72 67 72
i80696|Vossah|Alexis|France|DM CM|179|15 71 67 53 62 69 69 74 74 71 -1 5 3 18|56 53 38 46 47 56 46 76 76 68 68 68 73 70
i80695|Koumbassa|Seny|France|CB|186|16 70 57 32 47 54 70 71 53 58 1 3 2 19|70 26 25 35 36 25 35 74 79 44 52 68 72 68
i251845|Francis|Abu|Ghana|CM DM CB|179|17 69 71 66 65 71 68 71 72 66 1 3 3 25|60 54 54 48 65 66 59 75 71 74 65 68 70 77
i79390|Sauer|Mário|Slovakia|CM AM DM|179|19 69 70 66 66 70 50 63 73 81 1 3 3 22|53 54 53 57 69 64 58 64 57 67 74 52 59 54
i269923|Russell-Rowe|Jacen|Canada|ST AM|179|21 68 76 67 50 64 22 67 75 60 1 4 2 23|67 33 44 58 63 70 48 82 78 63 41 22 13 46
i85976|Diallo|Ismaïl|France|RB|179|23 67 76 54 58 62 60 65 78 75 1 3 3 23|53 61 42 53 58 48 52 69 63 66 58 58 64 54
i80771|Vignolo|Julián|Argentina|ST RW RM|179|24 66 74 67 55 65 29 62 71 59 1 3 3 19|63 57 44 58 66 68 49 73 68 62 53 24 26 48
i78379|Azizi|Ilyas|France|LW ST LM|179|27 65 76 57 62 69 23 45 78 51 1 4 3 18|43 58 56 62 56 56 55 52 45 82 58 19 25 38
i73286|Odogu|David|Germany|CB|186|12 65 63 32 45 52 65 66 57 50 1 3 2 20|65 30 27 42 24 26 38 73 76 46 50 65 69 57
i76522|Oppong|Sion|Sweden|LM LW|179|14 63 82 55 54 63 27 55 82 55 1 3 3 18|47 56 33 52 50 58 42 64 56 76 51 18 32 50
i80772|Zema|Darris|Algeria|RW AM RM CM|179|18 62 67 55 62 70 35 42 71 53 -1 4 3 19|45 62 48 53 54 51 67 46 37 83 61 33 43 39
i80691|Faty|Enzo|France|ST|179|20 62 76 62 48 59 23 62 75 54 1 3 3 19|60 40 42 58 62 62 45 78 75 60 43 19 23 34
i74134|Saka|Mathis|France|CM AM|179|22 61 64 49 62 68 48 51 68 60 1 3 3 19|47 59 47 48 47 44 58 49 46 78 60 50 56 53
i80773|Saïd Mchindra|Naïme|Comoros|GK|189|25 59 27 59 56 62 29 55 27 30 1 2 1 21|10 11 8 10 11 8 12 43 49 25 28 9 11 21 60 59 62 55 56`,
PFC: `i188943|Trapp|Kevin|Germany|GK|189|1 78 43 77 70 81 46 77 43 34 1 4 1 36|11 13 12 17 13 13 14 68 75 42 14 22 14 30 78 77 81 77 70
i70012|Sangui|Nhoa|France|LB CM LM DM|179|3 73 77 45 63 70 69 64 75 72 -1 2 2 20|58 69 38 40 41 43 59 70 61 77 59 70 73 61
i247248|Mbow|Moustapha|Senegal|CB|186|4 75 70 36 54 60 74 78 64 74 1 2 2 26|73 23 32 39 24 36 38 82 82 41 69 71 77 73
i269181|Coppola|Diego|Italy|CB|186|5 75 60 40 58 60 76 77 51 72 1 3 2 22|76 40 36 44 31 36 47 79 79 38 64 74 79 76
i219789|Traoré|Hamari|Mali|RB DM|179|2 75 70 57 72 74 74 72 67 68 1 3 3 34|71 78 42 47 58 52 74 78 72 69 73 72 77 75
i230020|Lees-Melou|Pierre|France|DM CM|179|8 77 56 71 77 76 72 70 60 78 1 4 3 33|58 76 68 65 76 68 78 66 68 68 78 79 73 68
i224030|Lopez|Maxime|France|CM DM AM|179|6 75 60 68 77 79 64 54 68 79 1 3 3 28|57 72 72 68 72 66 79 52 32 91 75 66 68 76
i216820|Simon|Moses|Nigeria|LM LW|179|10 76 87 71 69 80 36 62 89 71 1 4 4 31|45 76 58 75 70 68 73 71 66 89 62 34 42 38
i266099|Pagis|Pablo|France|AM LM CM LW|179|11 76 68 78 73 78 32 61 71 81 1 3 3 23|68 75 72 75 78 76 74 72 60 69 69 24 37 38
i257118|Kebbal|Ilan|Algeria|RM RW AM CM|179|9 77 76 73 74 82 24 53 83 83 -1 2 4 28|32 72 68 61 74 72 78 50 40 92 70 17 20 47
i251170|Sinayoko|Lassine|Mali|ST LW AM LM|179|7 77 76 78 68 76 43 77 74 84 1 4 3 26|68 68 52 74 72 82 58 81 80 65 64 44 39 59
i255266|Nkambadio|Obed|France|GK|189|13 74 31 71 67 79 30 72 31 20 1 2 1 23|11 13 14 17 5 8 10 50 47 39 25 11 10 20 74 71 79 72 67
i234612|Ikoné|Jonathan|France|RM RW|179|15 75 79 67 72 80 35 56 82 59 -1 3 4 28|39 72 72 70 68 64 78 58 50 87 64 34 36 65
i78070|Matondo|Rudy|France|CM DM|179|16 74 74 61 68 77 65 75 74 77 1 3 3 18|52 56 39 44 54 59 53 72 75 73 76 70 74 75
i276398|Camara|Adama|France|CM RB DM RM|179|17 73 73 63 69 74 70 70 72 75 1 3 3 29|56 62 43 53 64 61 60 71 70 73 71 74 74 62
i275070|Otávio||Brazil|CB|186|19 73 72 42 53 61 72 79 71 70 -1 2 2 24|73 33 35 43 60 24 43 85 80 52 66 73 72 84
i256731|Krasso|Jean-Philippe|Côte d Ivoire|ST AM|179|21 73 63 72 64 72 21 70 65 69 -1 3 3 29|74 57 47 74 69 74 69 84 83 64 58 12 18 33
i266041|Koleosho|Luca|Italy|LM RM LW RW|179|23 72 90 65 63 75 30 51 89 67 1 4 3 21|49 66 47 66 64 64 65 58 40 86 56 26 30 56
i76760|Zabi|Patrick|Côte d Ivoire|CM DM|179|24 71 79 64 66 73 61 77 75 79 1 3 4 19|54 56 44 56 66 62 56 75 79 61 66 68 61 68
i237331|De Smet|Thibault|Belgium|LB LM|179|27 71 65 52 64 66 67 71 63 74 -1 3 2 28|69 72 33 37 58 46 59 71 68 61 62 67 71 73
i248477|Chergui|Samir|Algeria|CB RB|186|12 71 46 43 64 65 72 66 53 54 1 2 2 27|69 64 43 40 44 42 41 70 71 63 66 74 74 68
i228774|Marchetti|Vincent|France|CM DM|179|14 70 58 57 69 69 67 71 64 77 -1 3 3 29|62 62 58 57 60 53 61 70 70 76 71 67 70 68
i272599|Ollila|Tuomas|Finland|LB LM|179|18 68 78 57 64 63 63 66 77 69 -1 2 2 26|68 66 60 41 59 54 58 77 66 62 62 59 68 58
i266205|Koré|Yoan|France|CB RB|186|20 65 57 36 56 57 63 68 46 49 1 3 2 21|64 60 30 41 32 33 47 70 79 61 55 62 65 65
i87144|Mbemba|Emmanuel|France|LB CB|179|22 65 67 32 53 53 67 61 65 65 -1 2 2 18|70 49 34 40 35 29 42 70 60 58 57 67 71 55`,
TRO: `i267599|Beach|Patrick|Australia|GK|189|1 71 29 66 72 75 31 66 29 23 -1 2 1 23|14 11 14 11 7 5 14 45 41 34 28 7 10 22 73 66 75 66 72
i256788|Boura|Ismaël|Comoros|LB LM|179|3 71 85 51 61 71 64 71 88 81 -1 2 3 26|58 71 32 38 57 48 53 77 66 78 58 61 69 67
i271691|Diaz|Junior|Côte d Ivoire|CB|186|4 74 78 29 53 53 74 77 75 71 1 2 2 23|76 43 38 31 30 22 42 89 81 64 55 70 77 70
i215708|Monfray|Adrien|France|CB|186|5 72 64 51 61 62 71 83 57 80 1 3 2 35|70 59 43 37 61 44 41 78 86 67 69 70 69 79
i278282|Titi|Yvann|France|RB DM|179|2 69 74 29 55 65 66 66 75 70 1 2 2 20|63 68 32 29 25 28 55 75 69 69 52 67 68 51
i73085|Mille|Antoine|France|CM DM|179|8 73 69 68 74 72 58 76 75 92 -1 3 3 29|65 71 75 67 68 67 73 77 71 59 74 56 63 70
i277356|Diop|Mouhamed|Senegal|CM DM|179|6 70 76 59 64 67 60 71 81 84 1 3 3 25|51 47 39 43 64 59 46 73 70 68 70 64 64 58
i76509|Karim|Dermane|Togo|AM CM DM|179|10 71 80 60 66 76 64 70 88 75 1 4 3 22|31 48 45 50 67 55 72 65 68 87 72 73 69 69
i272835|Picard|Hugo|France|LM RM LW RW|179|11 69 78 65 66 72 54 54 82 84 1 4 4 23|47 68 65 67 70 61 72 54 39 86 62 53 62 56
i209430|Ripart|Renaud|France|ST RM AM RW|179|9 69 61 67 66 68 64 79 58 80 1 3 3 33|68 63 56 72 66 64 65 77 83 67 63 63 64 70
i72138|Ifnaoui|Merwan|France|RM RW|179|7 71 73 62 69 72 36 51 78 78 -1 3 3 27|44 65 63 62 59 65 63 50 39 81 66 32 42 49
i224068|Konaté|Hillel|Burkina Faso|GK|189|13 69 54 66 67 69 53 68 54 22 1 2 1 31|16 16 18 26 18 15 16 63 57 55 18 15 18 20 66 66 69 68 67
i247758|Gomis|Iron|France|CM DM|179|15 68 73 59 65 71 59 69 75 78 1 3 3 26|45 56 48 56 63 59 64 65 67 80 68 63 65 63
i264079|Diawara|Kandet|Guinea|RM RW|179|16 68 84 61 58 70 23 66 86 77 1 3 3 26|42 66 37 54 57 59 53 70 71 80 51 23 19 37
i266049|Fatah|Amar|Sweden|LM LW RW RM|179|17 67 78 58 58 70 28 53 80 56 1 3 3 22|40 62 34 51 53 65 40 58 55 74 56 24 30 44
i277354|Maronnier|Lucas|France|RB RM|179|19 66 74 41 57 60 61 62 77 75 1 3 2 26|61 55 38 42 48 32 42 71 56 66 57 62 61 57
i201138|Boucher|Zacharie|France|GK|189|21 65 54 59 63 67 56 64 54 42 1 3 1 34|21 9 9 22 8 12 12 72 75 57 22 22 11 40 66 59 67 64 63
i248408|Gozzi|Paolo|Italy|CB LB|186|23 65 74 27 48 59 65 73 72 75 -1 2 2 25|56 48 25 32 24 20 29 76 76 54 51 64 65 63
i248584|Phliponeau|Alexandre|France|DM CM|179|24 64 38 43 62 61 59 67 39 76 1 3 2 26|53 52 58 54 42 36 57 54 66 60 63 62 60 61
i80538|Ouzenadji|Anis|France|LB|179|27 63 73 46 61 65 58 59 74 55 -1 3 2 19|57 67 42 49 47 47 42 69 61 75 62 56 65 54
i81340|Odede|Elijah|Nigeria|RW RM|179|12 61 72 54 53 66 30 51 72 41 1 3 3 19|36 65 41 40 44 61 46 53 56 70 46 26 36 49
i87575|Batola|Christ|France|ST|179|14 60 64 59 46 54 23 67 61 53 1 2 2 17|64 38 43 56 56 64 47 79 85 48 43 23 20 37
i74507|Akpakoun|Tom|France|CB RB|186|18 60 55 29 40 43 61 62 50 61 1 3 2 21|66 28 28 38 25 22 33 65 65 61 38 56 66 55
i74589|Traoré|Ibrahim|France|LM LW|179|20 59 71 54 54 62 26 62 69 62 1 2 3 20|57 48 41 56 48 55 45 69 70 78 52 24 25 39
i80542|Murcy|Roman|France|CM DM|179|22 58 62 44 56 59 52 63 65 63 1 3 2 20|47 42 50 51 39 46 36 60 68 48 59 45 59 51
i82157|Donkor|Noah|France|RB|179|25 58 68 28 49 55 55 53 71 48 1 2 2 19|41 63 41 30 31 28 39 56 60 68 56 53 61 41`,
LMF: `i232417|Kocik|Nicolas|France|GK|189|1 69 38 68 67 70 38 72 38 35 1 3 1 28|11 13 13 14 9 5 10 64 73 42 17 7 10 18 69 68 70 72 67
i265651|Calodat|Lucas|France|LB LM LW|179|3 69 85 60 58 68 63 71 90 81 -1 3 2 24|51 68 44 50 61 62 63 75 69 82 51 61 64 60
i264103|Torrente||Spain|CB|186|4 72 65 31 53 49 72 76 56 71 -1 3 2 24|72 35 21 39 31 21 29 79 80 36 61 70 72 73
i229646|Yohou|Samuel|Côte d Ivoire|CB|186|5 70 54 34 50 53 70 84 42 81 1 3 2 35|68 53 26 47 29 28 41 75 92 67 58 73 66 69
i201042|Sidibé|Djibril|France|RB RM CB|179|2 76 61 57 71 68 78 74 61 70 1 4 3 34|70 74 66 43 58 56 72 75 76 56 66 78 78 75
i257975|Brahimi|Billal|Algeria|RW ST LM RM|179|8 72 75 69 69 73 27 67 75 65 -1 3 3 26|51 69 64 54 69 70 64 71 73 70 60 22 29 55
i78764|Quarshie|Edwin|France|DM CM|179|6 68 45 57 56 64 66 71 43 72 1 2 2 30|60 38 43 50 66 55 45 64 72 58 63 68 66 68
i248357|Lauray|Alexandre|France|DM CM|179|10 67 67 44 66 62 65 71 61 77 1 2 2 29|64 64 66 48 49 35 67 69 68 63 63 64 67 69
i241818|Buades|Lucas|France|RB RM|179|11 71 74 62 65 64 67 74 75 83 1 3 3 28|64 73 54 58 58 65 51 80 78 71 62 63 72 49
i266586|Mafouta|Louis|Central African Republic|ST|179|9 71 84 70 51 68 29 74 83 88 1 4 3 32|70 42 61 66 63 74 57 86 78 84 39 25 26 41
i232118|Rabillard|Antoine|France|ST|179|7 71 64 68 59 73 34 65 67 78 1 4 2 30|75 56 56 74 58 73 63 78 70 70 52 37 22 31
i254662|Hatfout|Ewan|France|GK|189|13 63 29 64 68 64 25 66 29 24 1 3 1 26|10 11 10 15 7 6 13 39 39 37 23 7 11 25 63 64 64 66 68
i78878|Gueye|Dame|Senegal|ST|179|15 71 52 73 54 69 23 69 59 76 1 3 2 31|73 48 50 67 72 75 59 76 72 59 41 18 19 53
i252302|Larouci|Yasser|Algeria|LB LM|179|16 68 70 48 60 69 64 64 71 67 -1 2 2 25|60 66 44 46 48 45 58 70 60 63 52 63 65 67
i78760|Boissé|Noa|France|CB RB DM|186|17 68 66 35 55 62 70 64 71 63 1 3 2 20|66 68 30 51 35 28 53 73 63 62 52 67 73 63
i78761|Eyoum|Théo|France|CB|186|19 68 56 28 51 52 67 77 52 74 1 2 2 24|67 48 38 41 26 22 31 75 84 45 60 67 70 63
i78757|Voyer|Harold|France|CB|186|21 68 49 27 50 55 68 75 55 71 -1 2 2 29|61 46 26 38 18 26 43 73 80 36 63 71 68 70
i71778|Bamba|Rayan|France|RM RB RW|179|23 66 79 62 57 65 62 69 78 69 1 3 3 22|51 63 38 44 63 66 48 74 74 69 58 63 63 57
i257397|Robin|Milan|France|CM AM|179|24 66 69 64 65 67 58 66 65 79 1 3 3 26|61 58 62 64 68 61 67 69 67 70 61 57 62 47
i83817|Bourabaa|Adil|France|RM CM RB RW|179|27 66 71 59 63 66 53 59 72 64 1 3 3 21|40 64 60 62 56 64 54 56 58 72 59 51 64 58
i78771|Colas|Erwan|France|ST AM|179|12 66 83 66 51 71 22 52 83 68 1 3 3 29|45 65 41 61 59 69 67 61 50 77 32 15 22 36
i80229|Harhouz|William|France|ST|179|14 65 68 62 54 60 20 70 71 63 1 2 2 26|73 63 30 59 55 62 39 86 79 60 46 13 18 50
i79497|Bretelle|Lucas|France|DM CM|179|18 64 62 46 62 63 59 59 59 46 1 3 2 24|50 54 48 55 42 46 45 56 56 74 64 62 64 81
i78766|Rossignol|Martin|France|CM DM|179|20 64 59 62 63 69 45 43 56 37 1 2 2 22|35 44 50 46 74 53 69 39 46 63 70 48 53 46
i79109|Vercruysse|Jean|France|CM AM|179|22 63 65 61 68 65 49 72 69 76 1 3 2 26|46 70 76 71 59 58 72 69 81 66 69 29 52 46
i78756|Delbecque|Augustin|France|GK|189|25 57 23 59 51 59 21 62 23 19 1 3 1 24|10 11 12 16 9 7 12 45 53 36 26 14 10 22 56 59 59 62 51`,
SLB: `i250753|Trubin|Anatoliy|Ukraine|GK|189|1 80 49 76 77 84 45 83 49 33 1 2 1 25|40 11 13 18 8 9 13 76 69 36 32 9 11 28 77 76 84 83 77
i266096|Tomás Araújo||Portugal|CB RB|186|4 78 82 30 69 72 77 79 81 75 1 2 3 24|74 58 30 39 22 25 52 90 83 63 79 78 80 73
i220440|Lenglet|Clément|France|CB|186|5 77 53 45 69 66 77 75 52 67 -1 4 2 31|79 53 35 49 44 38 59 80 79 56 76 78 76 75
i268913|Circati|Alessandro|Australia|CB|186|27 74 50 41 58 51 74 79 42 77 1 3 2 22|74 48 50 40 72 24 72 75 81 37 65 71 78 75
i260952|Schjelderup|Andreas|Norway|LW LM|179|15 80 81 75 75 82 42 59 83 77 1 4 3 22|39 77 65 69 69 79 76 61 55 85 66 36 47 47
i231913|Aursnes|Fredrik|Norway|CM DM RM RW|179|6 81 75 72 78 80 77 82 73 92 1 3 3 30|68 76 63 66 72 72 72 80 78 80 80 78 78 80
i262881|Ríos|Richard|Colombia|CM DM AM|179|10 78 81 69 76 81 72 85 83 89 1 3 3 26|70 74 72 53 70 65 73 87 83 84 77 68 79 86
i231416|Lukébakio|Dodi|Belgium|RW RM LW LM|179|8 80 85 79 75 82 31 65 84 71 -1 3 4 28|55 75 68 80 78 78 84 77 71 80 67 26 29 38
i216547|Rafa||Portugal|AM RW RM|179|11 80 86 75 77 84 48 57 88 77 1 2 4 33|49 78 56 59 76 75 81 65 51 89 75 58 47 47
i229188|Pavlidis|Vangelis|Greece|ST|179|9 82 79 82 72 80 47 82 81 87 1 4 3 27|80 62 54 81 79 84 76 84 82 76 72 42 46 77
i259913|Sudakov|Georgiy|Ukraine|AM LM LW|179|16 78 80 76 77 80 60 72 82 79 1 4 3 24|68 75 68 78 77 74 77 80 70 80 78 58 58 68
i270060|Samuel Soares||Portugal|GK|189|13 70 60 67 83 72 59 68 60 33 1 2 1 24|14 12 13 15 23 9 13 73 75 57 60 22 13 31 69 67 72 68 83
i245235|Bah|Alexander|Denmark|RB RM|179|2 78 88 65 72 75 73 80 86 80 1 4 3 28|71 75 64 51 65 59 75 81 78 79 70 73 74 83
i247172|Durán|Jhon|Colombia|ST|179|7 78 80 81 62 75 34 80 76 70 -1 2 3 22|72 53 60 68 81 80 60 87 84 68 58 28 33 83
i252495|Kamiński|Jakub|Poland|LM AM RM LB|179|3 77 84 70 69 79 57 62 83 87 1 3 3 24|68 69 54 52 68 76 69 73 54 85 62 55 57 49
i245253|Barreiro|Leandro|Luxembourg|CM DM AM|179|17 77 80 70 69 79 73 69 81 85 1 3 3 26|52 54 46 53 67 74 62 68 58 90 72 79 74 79
i246871|Barrenechea|Enzo|Argentina|DM CM|179|19 77 57 69 72 74 72 73 58 82 1 3 3 25|45 54 54 62 73 66 63 60 69 64 79 75 76 76
i277252|Dahl|Samuel|Sweden|LB LM|179|21 75 83 52 68 76 68 70 81 83 -1 3 3 23|50 71 42 47 49 50 68 70 63 77 66 67 73 73
i211368|Bruma||Portugal|LW LM|179|23 75 81 74 70 78 32 59 80 54 1 3 4 31|53 70 74 72 75 74 79 69 60 87 61 38 27 60
i269292|Prestianni|Gianluca|Argentina|RW RM AM ST|179|24 75 87 64 65 81 44 53 91 71 1 3 4 20|26 68 49 61 63 64 56 49 34 92 60 55 44 79
i274105|Manu Silva||Portugal|DM CB CM|179|12 72 57 51 66 64 69 80 58 77 1 3 2 25|68 57 46 54 65 38 58 78 85 54 75 68 73 72
i81674|Gonçalo Moreira||Portugal|AM CM|179|14 66 69 62 62 75 36 47 73 61 1 3 3 20|34 59 58 61 61 62 61 41 35 92 59 33 35 61
i79687|Wynder|Joshua|United States|CB|186|18 66 60 31 44 54 65 68 61 56 1 2 2 21|66 32 29 42 24 27 28 73 73 49 46 65 66 68
i79686|Diogo Ferreira||Portugal|GK|189|20 64 41 60 51 65 42 63 41 33 -1 1 1 19|11 11 10 17 6 7 10 60 68 52 22 6 11 24 64 60 65 63 51
i83401|Daniel Banjaqui||Portugal|RB|179|22 63 79 44 55 62 58 62 78 67 1 3 3 18|55 58 41 42 42 43 58 71 62 71 56 57 61 55
i279144|Umeh|Jaden|Republic of Ireland|LW LM|179|25 63 84 55 58 68 28 52 86 67 1 3 3 18|41 59 64 45 55 56 65 58 51 81 53 25 27 35`,
FCP: `i234577|Diogo Costa||Portugal|GK|189|1 86 33 84 86 84 35 84 33 28 1 2 1 26|11 13 10 14 9 6 10 62 63 42 55 18 13 23 85 84 84 84 86
i265693|Kiwior|Jakub|Poland|CB LB|186|3 82 71 42 72 76 83 78 66 74 -1 3 2 26|81 65 34 39 45 29 59 85 80 63 81 82 84 78
i220570|Bednarek|Jan|Poland|CB|186|4 82 50 22 63 70 83 83 59 79 1 2 2 30|84 44 26 32 23 19 23 85 85 62 76 83 82 83
i235134|Rosario|Pablo|Dominican Republic|DM CM CB|179|5 78 63 64 70 74 76 82 61 84 1 3 3 29|70 59 54 58 65 59 59 77 81 70 72 77 76 82
i270674|Alberto Costa||Portugal|RB RM|179|2 78 83 63 73 70 74 76 81 88 1 2 2 22|68 78 48 46 61 62 78 82 74 59 64 69 76 66
i258729|Gabri Veiga||Spain|CM AM|179|8 80 76 77 79 80 62 73 73 72 1 4 4 24|52 69 78 60 80 77 74 71 74 74 81 75 74 70
i279015|Froholdt|Victor|Denmark|CM DM AM|179|6 82 79 76 76 81 78 80 78 93 1 4 3 20|68 66 55 63 76 77 69 79 72 78 79 83 79 84
i260599|Varela|Alan|Argentina|DM CM|179|10 80 69 65 75 76 77 80 70 84 1 3 3 25|64 66 66 62 65 60 78 76 76 71 76 79 77 84
i77033|William Gomes||Brazil|RW LW RM LM|179|11 77 84 73 73 79 30 56 85 64 -1 3 4 20|39 75 66 61 70 74 83 63 58 86 64 29 36 41
i277581|Samu||Spain|ST|179|9 80 79 80 58 70 36 84 75 74 1 3 3 22|82 48 50 75 72 84 56 94 92 57 57 33 32 76
i238896|Pepê||Brazil|RW RM LW LM|179|7 77 86 67 70 82 52 61 86 76 1 2 4 29|42 68 53 65 69 65 67 63 56 86 69 70 45 54
i198513|Cláudio Ramos||Portugal|GK|189|13 73 55 72 64 72 55 72 55 44 1 3 1 34|21 10 13 13 16 14 15 74 75 62 23 21 17 27 78 72 72 72 64
i228941|André Silva||Portugal|ST|179|15 77 71 77 70 77 46 75 74 67 1 3 4 30|82 60 58 80 76 77 75 89 77 77 63 59 40 75
i251615|Francisco Moura||Portugal|LB LM|179|16 76 74 63 75 75 71 74 75 79 -1 2 3 27|66 79 60 50 50 67 72 77 71 72 72 72 73 73
i252929|Borja Sainz||Spain|LW LM|179|17 76 82 76 73 76 55 70 83 83 1 3 3 25|34 73 62 66 77 75 79 62 60 79 64 55 55 83
i72093|Martim Fernandes||Portugal|RB LB RM LM|179|19 76 82 56 70 75 71 67 82 74 1 2 2 20|55 75 50 58 66 42 63 72 62 79 63 69 74 67
i228010|Hwang In Beom||Korea Republic|CM DM AM|179|21 76 62 70 76 77 63 65 63 84 1 5 4 29|56 65 75 42 76 67 74 62 58 80 78 68 65 59
i244206|Pérez|Nehuén|Argentina|CB|186|23 76 55 37 54 55 78 76 55 72 1 3 2 26|74 43 32 43 30 35 36 77 77 50 64 79 81 80
i242380|Stephen Eustáquio||Canada|DM CM CB|179|24 74 66 67 73 72 72 73 67 75 1 3 2 29|56 72 66 65 69 64 74 76 70 71 73 73 74 75
i251528|Sanusi|Zaidu|Nigeria|LB LM|179|27 74 86 37 58 66 71 72 82 76 -1 2 2 29|55 66 29 42 29 29 53 83 70 74 60 74 74 68
i75754|Pietuszewski|Oskar|Poland|LM LW RM RW|179|12 74 84 68 71 73 22 58 83 73 1 3 4 18|43 71 61 62 68 70 74 62 56 82 65 21 21 42
i271300|Prpić|Dominik|Croatia|CB|186|14 73 69 31 61 67 72 76 65 70 -1 2 2 22|70 53 22 34 45 23 33 77 78 56 74 70 74 79
i278587|Gül|Deniz|Turkey|ST|179|18 72 72 71 60 71 31 75 69 75 1 3 3 22|63 42 47 62 64 73 47 77 79 69 59 32 26 66
i231474|João Costa||Portugal|GK|189|20 69 18 67 68 73 25 70 18 23 1 1 1 30|10 13 14 16 13 10 13 50 58 34 26 13 13 19 70 67 73 70 68
i274078|Vasco Sousa||Portugal|AM CM DM|179|22 69 69 58 68 73 49 46 70 68 1 3 3 23|35 64 55 59 59 52 60 39 33 73 70 48 53 52
i85894|Bernardo Lima||Portugal|CM DM|179|25 63 71 58 61 63 60 67 71 66 1 3 3 18|58 48 55 55 68 51 53 70 67 61 64 59 62 68`,
SCP: `i210385|Rui Silva||Portugal|GK|189|1 81 31 78 77 84 31 81 31 27 -1 3 1 32|14 13 20 30 14 20 19 67 76 34 30 27 10 19 82 78 84 81 77
i257179|Gonçalo Inácio||Portugal|CB|186|4 80 76 37 71 73 81 81 75 82 -1 2 2 25|81 52 27 40 28 23 64 83 82 76 84 82 82 78
i254262|Debast|Zeno|Belgium|CB DM CM|186|5 78 70 56 76 74 78 77 66 81 1 4 3 22|77 77 71 42 65 51 77 81 74 61 81 78 80 77
i252144|Eduardo Quaresma||Portugal|CB RB|186|2 78 81 54 68 74 78 75 84 69 1 3 3 24|74 65 35 43 60 45 62 88 77 68 72 77 81 75
i254817|Araújo|Maximiliano|Uruguay|LM LB LW|179|3 81 85 69 76 81 71 75 87 82 -1 2 4 26|62 79 58 60 54 76 74 79 70 85 73 73 71 79
i252143|Daniel Bragança||Portugal|CM AM DM|179|10 77 76 71 76 79 66 63 76 68 -1 2 3 27|49 65 73 66 72 74 76 66 61 77 78 72 70 59
i276471|Altimira||Spain|DM CM|179|15 77 69 65 71 73 76 77 68 75 1 3 3 25|67 58 44 46 63 65 70 78 80 65 76 77 78 72
i266097|Geny Catamo||Mozambique|RM LM RW LW|179|11 79 92 74 69 82 64 62 93 79 -1 3 4 25|52 72 54 53 78 74 74 71 55 91 59 65 66 56
i240950|Pedro Gonçalves||Portugal|LM AM LW|179|8 82 72 82 82 83 63 68 72 77 1 4 4 28|59 82 81 82 83 83 82 70 64 82 79 71 65 64
i245158|Suárez|Luis Javier|Colombia|ST|179|9 82 83 82 69 80 42 78 82 79 1 4 3 28|77 66 60 76 76 85 68 88 76 74 57 56 41 77
i251377|Zalazar|Rodrigo|Uruguay|AM CM RW|179|6 82 82 83 80 82 66 76 79 84 1 4 3 27|54 75 77 82 85 82 83 73 71 85 81 71 68 81
i237704|João Virgínia||Portugal|GK|189|13 72 54 74 66 75 52 70 54 16 -1 3 1 26|10 14 13 12 9 8 11 62 57 30 29 10 10 29 73 74 75 70 66
i258015|Ioannidis|Fotis|Greece|ST|179|7 76 77 75 62 77 35 77 76 75 1 4 3 26|75 50 50 80 72 77 70 87 80 75 59 34 35 70
i266253|Fresneda||Spain|RB RM|179|16 76 81 51 61 75 72 72 80 85 1 4 3 21|62 68 30 41 48 57 50 76 69 71 53 71 76 62
i227890|Nuno Santos||Portugal|LM LB LW|179|17 75 73 78 74 75 69 72 77 72 -1 2 4 31|59 75 78 71 80 74 79 74 68 75 72 70 70 79
i255634|Vagiannidis|Georgios|Greece|RB RM|179|19 75 81 54 70 75 70 70 83 81 1 3 3 24|59 73 45 42 51 52 71 75 65 78 65 71 71 68
i70007|Andersen|Silas|Denmark|DM CM|179|21 74 66 55 65 66 71 84 64 88 1 3 3 22|67 53 42 60 50 56 55 80 88 62 69 71 73 71
i73379|Doumbia|Issa|Italy|CM DM|179|23 73 73 68 70 73 67 77 70 86 1 2 2 22|65 61 54 58 66 69 64 76 75 71 71 69 71 72
i72754|Luis Guilherme||Brazil|LM RM AM LW|179|24 72 76 63 66 76 33 57 75 50 -1 4 4 20|55 69 51 60 53 66 69 71 67 78 64 19 33 38
i71781|Ba|Ibrahima|Senegal|CB|186|27 72 64 30 45 60 70 78 63 63 1 2 2 21|69 26 39 42 37 21 24 80 86 54 54 69 72 77
i266245|Irankunda|Nestory|Australia|RM ST LM RW|179|12 70 92 71 63 73 43 74 91 61 1 3 3 20|58 64 77 59 74 65 70 84 78 92 54 42 47 78
i75150|João Simões||Portugal|CM DM AM|179|14 70 72 60 69 70 61 69 71 77 -1 3 3 19|46 62 64 61 52 62 64 64 68 71 73 67 62 62
i277971|Pedro Lima||Brazil|CM AM DM|179|18 69 64 54 69 70 58 62 66 58 -1 2 3 23|55 55 47 53 55 51 62 66 64 71 73 55 66 59
i270865|Diego Calai||Brazil|GK|189|20 68 22 65 66 70 22 70 22 21 1 4 1 22|11 11 12 12 6 5 11 61 77 35 34 12 11 16 68 65 70 70 66
i71176|Rafael Nel||Portugal|ST|179|22 68 76 67 53 68 24 70 77 70 1 4 2 21|63 34 51 64 62 68 43 80 75 73 47 27 20 57
i85333|Derry|Jesse|England|LM LW|179|25 68 76 65 63 71 28 53 77 57 1 4 4 19|52 66 58 60 64 65 68 63 53 78 59 24 28 44`,
BRG: `i71515|Bernardo||Brazil|GK|189|1 71 42 69 66 70 42 72 42 26 -1 2 1 24|10 10 11 17 9 8 10 63 70 39 27 11 12 23 69 69 70 72 66
i269420|Leonardo Lelo||Portugal|LM LB|179|3 76 81 59 73 75 71 73 82 90 -1 3 3 26|61 77 48 48 64 60 68 76 66 77 70 72 73 69
i255471|Vítor Carvalho||Brazil|DM CM CB|179|4 75 76 60 64 71 72 80 77 84 1 2 2 29|53 46 45 49 60 58 67 76 80 69 71 74 74 78
i264191|Lagerbielke|Gustaf|Sweden|CB|186|5 75 52 37 61 64 74 78 40 69 1 3 2 26|80 34 28 37 22 35 33 79 84 44 76 73 74 74
i245597|Víctor Gómez||Spain|RB RM RW|179|2 78 83 51 75 78 72 75 85 86 1 4 3 26|63 78 52 46 60 40 72 79 69 82 74 71 74 76
i162347|João Moutinho||Portugal|CM DM|179|6 77 36 67 80 75 70 65 41 75 1 4 3 39|62 75 80 70 68 62 80 58 59 58 83 71 70 69
i264418|Gorby|Jean Baptiste|France|DM CM|179|10 74 45 55 67 69 71 72 44 72 1 3 2 24|56 54 48 53 61 50 55 62 72 57 72 71 74 76
i213516|Ricardo Horta||Portugal|AM LW RM CM|179|11 82 78 81 81 82 46 70 78 81 1 4 3 31|55 78 80 77 84 80 82 71 64 83 77 55 50 69
i241522|Wind|Jonas|Denmark|ST AM|179|7 75 52 76 71 75 36 74 55 60 1 3 4 27|77 58 65 73 72 77 73 82 82 69 70 35 29 67
i259070|Pau Víctor||Spain|ST RW AM RM|179|9 75 73 75 70 76 51 69 75 63 1 3 3 24|69 62 60 66 69 77 69 76 69 79 68 48 52 73
i271132|Gabriel Silva||Brazil|LW ST RM LM|179|16 74 95 70 67 74 29 62 94 72 1 3 3 24|57 66 70 72 68 73 70 78 64 90 65 26 24 41
i241976|Tiago Sá||Portugal|GK|189|13 66 45 65 63 64 44 65 45 26 1 2 1 31|10 13 12 13 6 9 14 62 67 55 29 14 14 26 65 65 64 65 63
i279769|Diogo Travassos||Portugal|RB LB RM LM|179|8 74 88 64 70 76 67 73 90 79 1 5 3 22|58 74 66 73 62 64 69 78 69 81 66 68 68 75
i264438|Gabri Martínez||Spain|LM RM LW RW|179|15 74 83 66 66 76 59 67 82 82 1 3 4 23|40 67 40 64 60 69 64 65 67 83 64 62 60 50
i258315|Arrey-Mbi|Bright|Germany|CB LB|186|17 74 84 29 53 66 72 80 76 80 -1 3 2 23|74 35 29 33 24 25 31 88 82 70 62 72 75 71
i240453|Niakaté|Sikou|Mali|CB|186|19 74 72 39 52 64 74 79 70 78 -1 3 2 27|75 43 32 43 34 30 36 84 80 62 56 75 74 77
i247138|Fran Navarro||Spain|ST|179|21 73 73 74 56 71 36 75 71 76 1 3 3 28|75 43 49 77 71 73 55 83 75 72 53 33 33 70
i259581|Sergio Barcia||Spain|CB|186|23 73 79 32 60 63 73 78 73 82 1 3 2 25|75 55 29 34 27 29 33 86 80 52 68 73 73 68
i277871|Tıknaz|Demir Ege|Turkey|DM CM|179|24 72 69 65 66 69 68 76 66 80 1 3 2 22|63 49 43 50 67 65 50 74 75 60 71 65 71 74
i276304|Milošević|Jovan|Serbia|ST|179|27 72 54 73 57 69 33 71 55 60 1 3 2 21|75 46 58 68 65 77 60 78 78 54 50 27 29 65
i268468|Barišić|Adrian|Bosnia and Herzegovina|CB|186|12 71 49 27 45 41 74 77 51 73 1 3 2 25|76 24 22 34 19 25 29 82 83 44 63 68 75 64
i271495|Dorgeles|Mario|Côte d Ivoire|CM RM AM DM|179|14 70 75 62 67 74 58 64 76 70 -1 3 2 22|40 63 45 45 63 64 48 61 61 80 69 60 61 64
i269922|Huseinbašić|Denis|Bosnia and Herzegovina|DM CM CB AM|179|18 70 66 62 65 73 63 70 67 72 1 3 2 25|53 48 36 43 58 67 44 65 67 68 69 65 65 74
i76240|Diego Rodrigues||Portugal|CM DM|179|20 68 67 58 64 69 63 66 66 70 1 3 2 21|53 47 39 52 57 58 46 63 62 63 68 62 65 72
i279896|Bajrami|Adrian|Switzerland|CB LB DM|186|22 67 65 27 44 44 68 67 63 65 -1 2 2 24|65 40 24 31 20 24 28 70 69 56 42 68 68 65`,
AJX: `i192448|ter Stegen|Marc-André|Germany|GK|189|1 82 41 82 85 82 44 81 41 35 1 4 1 34|11 18 12 25 10 14 18 68 75 37 63 22 13 43 81 82 82 81 85
i264220|Baas|Youri|Holland|CB LB CM|186|3 78 73 41 72 74 79 73 67 70 -1 2 2 23|74 69 35 42 35 42 61 86 75 71 75 76 80 66
i190815|Blind|Daley|Holland|CB LB CM|186|4 75 34 62 82 75 77 68 34 56 -1 3 3 36|75 80 62 54 64 56 84 68 72 66 81 77 78 71
i265390|Regeer|Youri|Holland|DM CM RB CB|179|2 73 69 57 71 72 71 69 70 75 1 3 3 23|59 64 55 51 54 59 64 70 69 71 74 74 70 60
i232440|Caio Henrique||Brazil|LB LM|179|8 77 77 58 77 77 72 66 76 80 -1 2 3 29|62 83 72 48 60 54 80 71 57 71 70 73 75 69
i274288|Gloukh|Oscar|Israel|AM LW CM LM|179|10 77 72 74 73 82 34 49 83 67 1 4 4 22|52 66 67 68 74 75 74 59 39 87 64 27 31 48
i212194|Brandt|Julian|Germany|AM CM DM|179|6 82 69 77 83 84 45 69 67 83 1 4 4 30|57 78 78 55 76 76 82 70 71 78 83 54 32 44
i203483|Klaassen|Davy|Holland|CM DM|179|15 76 41 77 72 70 74 75 50 73 1 3 3 33|75 65 53 75 74 77 64 74 75 61 75 73 75 76
i200260|Berghuis|Steven|Holland|RW AM RM CM|179|11 76 62 75 84 76 42 66 67 73 -1 2 3 34|48 84 75 82 73 73 85 54 62 74 84 40 40 70
i277797|Marcos Leonardo||Brazil|ST AM|179|9 78 77 77 60 73 27 66 75 71 1 3 3 23|80 51 49 75 69 80 55 93 74 84 52 26 17 34
i228687|Dolberg|Kasper|Denmark|ST|179|7 77 68 78 66 75 30 67 66 62 1 3 3 28|74 50 75 84 77 78 75 81 80 71 55 23 24 38
i236571|Paes|Maarten|Indonesia|GK|189|13 71 31 68 66 72 31 72 31 34 1 3 1 28|13 13 10 10 8 10 12 57 60 35 25 12 12 19 72 68 72 72 66
i258911|Arokodare|Tolu|Nigeria|ST|179|16 75 76 74 56 65 31 82 70 70 1 3 2 25|77 35 55 66 73 75 57 91 94 40 52 18 35 64
i279841|Carrizo|Maher|Argentina|RW RM|179|17 74 86 69 66 78 42 71 85 72 -1 3 3 20|68 70 64 67 65 70 76 83 73 78 58 34 50 61
i253399|Edvardsen|Oliver|Norway|LW RW LM RM|179|19 72 80 67 64 74 56 72 84 70 1 3 3 27|68 64 44 50 61 72 62 88 70 91 59 56 52 77
i272357|Lucas Rosa||Brazil|RB LB DM|179|21 72 78 42 62 67 69 70 76 78 1 4 3 26|58 67 42 40 40 38 58 73 68 69 63 70 69 62
i269153|Gaaei|Anton|Denmark|RB RM|179|23 71 86 66 63 65 62 75 83 92 1 1 2 23|52 72 44 64 68 58 67 72 67 71 53 64 65 74
i236572|Wijndal|Owen|Holland|LB LM|179|24 71 78 54 69 69 65 71 80 75 -1 2 3 26|56 70 44 42 53 48 70 66 67 75 67 67 67 75
i71351|Mokio|Jorthy|Congo DR|DM CM LB|179|27 71 67 50 64 72 69 70 69 70 -1 3 2 18|59 58 22 39 46 56 36 74 76 65 71 71 71 56
i74140|Janse|Dies|Holland|CB|186|5 70 63 36 61 63 68 79 61 71 -1 3 2 20|69 58 28 41 31 29 56 80 87 46 67 67 67 67
i76944|Bounida|Rayane|Morocco|RW AM RM|179|12 69 66 62 72 74 33 55 73 64 1 4 4 20|30 71 71 61 60 58 77 52 55 81 67 26 31 42
i76116|Bouwman|Aaron|Holland|CB|186|14 68 57 51 56 61 68 70 60 67 1 3 2 19|68 53 42 59 40 49 49 73 72 63 56 68 69 66
i80146|Heerkens|Joeri|Holland|GK|189|18 66 24 63 67 69 22 68 24 29 1 3 1 20|10 16 13 13 7 9 14 51 59 32 32 12 12 20 67 63 69 68 67
i82789|Ouazane|Abdellah|Morocco|AM LW CM LM|179|20 66 76 61 64 71 42 63 72 64 1 3 4 17|46 61 64 65 56 59 69 64 69 68 58 43 43 47
i266448|van Axel Dongen|Amourricho|Holland|LW LM|179|22 66 79 59 59 70 29 55 80 45 1 4 4 21|39 62 49 58 56 60 62 53 63 74 52 26 28 48
i278911|Gooijer|Tristan|Holland|RB CB DM|179|25 65 71 38 52 64 62 72 70 66 1 3 2 21|59 61 33 45 34 29 42 72 73 59 47 58 64 77`,
FEY: `i262931|Ernst|Tjark|Germany|GK|189|1 72 32 73 62 76 31 69 32 26 1 4 1 23|10 10 11 11 9 8 12 54 55 28 33 19 12 25 77 73 76 69 62
i266160|Mika Mármol||Spain|CB LB|186|3 75 85 55 66 73 74 79 83 85 -1 3 2 25|75 61 31 39 52 54 56 89 78 74 72 75 74 71
i246826|Watanabe|Tsuyoshi|Japan|CB|186|4 78 74 39 53 61 79 78 76 73 1 3 2 29|76 25 37 40 46 33 45 89 82 64 69 80 80 72
i226853|St. Juste|Jeremiah|Holland|CB|186|5 74 89 57 65 71 74 74 88 70 1 3 3 29|70 57 42 59 48 59 36 85 74 75 70 74 75 74
i271266|Read|Givairo|Holland|RB RM|179|2 76 79 56 70 73 71 75 83 73 1 3 3 20|58 76 37 48 58 52 72 79 75 78 64 73 74 74
i244728|Steijn|Sem|Holland|AM CM DM|179|8 77 67 82 74 76 43 70 71 72 1 3 3 24|74 68 81 83 79 82 72 71 66 72 69 34 40 78
i263603|Targhalline|Oussama|Morocco|DM CM|179|6 76 64 64 72 76 74 68 48 78 1 3 3 24|64 60 60 56 68 62 65 63 62 76 75 80 74 72
i260521|Bos|Jordan|Australia|LB LW LM|179|10 76 90 65 68 75 69 80 86 83 -1 4 3 23|59 74 50 48 68 63 69 84 81 79 63 72 69 73
i262221|Valente|Luciano|Holland|CM AM DM|179|11 77 71 67 78 79 62 75 69 81 1 3 3 22|68 75 58 48 75 62 79 75 73 77 78 64 61 73
i70726|Hadj Moussa|Anis|Algeria|RW RM|179|9 77 79 74 69 84 31 61 83 81 -1 3 5 24|47 69 63 56 77 78 77 67 60 92 63 21 29 35
i252162|Ueda|Ayase|Japan|ST|179|7 78 74 78 62 73 30 73 75 66 1 4 3 28|90 47 64 76 77 78 65 95 76 76 50 23 24 71
i229114|Bossin|Liam|Republic of Ireland|GK|189|13 65 45 63 61 65 46 62 45 26 1 3 1 30|18 14 21 22 22 20 24 65 69 37 22 20 20 34 66 63 65 62 61
i244889|Vanhoutte|Charles|Belgium|DM CM|179|15 75 52 65 73 71 72 78 62 85 1 3 2 27|63 72 71 61 68 63 73 73 75 68 73 73 74 76
i277483|Zechiël|Gjivai|Holland|CM DM CB|179|16 74 75 67 68 75 69 71 76 80 1 3 3 22|64 54 52 51 65 69 64 75 66 82 73 69 70 69
i239778|Moder|Jakub|Poland|CM AM DM|179|17 74 55 70 74 72 67 77 52 80 1 3 3 27|65 70 71 80 72 66 71 71 77 58 75 72 64 77
i257502|Smal|Gijs|Holland|LB CM DM LM|179|19 73 68 61 75 70 69 70 75 67 -1 1 3 29|59 80 69 54 67 57 77 68 75 58 74 68 69 60
i263773|Beelen|Thomas|Holland|CB|186|21 73 77 43 63 68 72 78 75 71 1 3 3 25|74 58 49 55 40 36 53 88 84 59 67 70 73 68
i234686|Lotomba|Jordan|Switzerland|RB LB CM|179|23 73 71 48 65 71 72 69 78 61 1 4 2 27|66 72 39 50 46 44 61 78 70 75 59 72 73 72
i256097|Javi López||Spain|LB LM|179|24 73 73 45 67 70 70 69 72 72 -1 3 2 24|65 75 31 36 36 45 73 74 69 74 62 71 72 62
i226662|Nieuwkoop|Bart|Holland|RB RW RM|179|27 72 70 62 71 70 70 73 68 64 1 3 3 30|71 74 50 42 60 63 66 79 74 65 73 72 69 80
i262790|Deijl|Mats|Holland|RB RM|179|12 72 68 58 62 66 70 76 66 83 1 3 2 29|58 66 62 78 57 55 59 71 74 62 62 69 71 75
i257920|Tengstedt|Casper|Denmark|ST|179|14 72 72 72 63 69 36 61 78 42 1 3 3 26|70 62 60 65 68 74 64 81 71 70 52 34 28 54
i252931|Ivanušec|Luka|Croatia|AM LM CM LW|179|18 71 58 69 70 77 57 71 77 71 1 3 4 27|53 68 70 74 71 65 69 71 70 81 69 59 60 72
i266453|Gonçalo Borges||Portugal|RW LW RM LM|179|20 71 83 58 62 74 29 58 86 61 1 3 4 25|39 69 48 53 47 58 45 64 60 80 53 24 33 46
i79338|Diarra|Gaoussou|Mali|LW RW LM|179|22 70 83 69 62 72 29 58 81 65 1 3 3 23|49 66 48 57 71 67 68 66 59 78 48 24 27 45
i277928|Berger|Mannou|Holland|GK|189|25 59 20 57 53 64 22 57 20 23 1 3 1 21|11 11 23 16 19 16 23 53 69 30 24 20 12 31 60 57 64 57 53`,
PSV: `i242948|Kovář|Matěj|Czech Republic|GK|189|1 77 26 76 78 77 30 77 26 28 1 4 1 26|11 15 11 15 6 9 27 54 55 31 50 18 14 28 76 76 77 77 78
i251804|Dest|Sergiño|United States|RB LB RM LM|179|3 79 87 60 75 83 72 75 89 88 1 5 4 25|59 76 43 39 62 60 74 78 68 89 71 73 75 73
i235149|Schouten|Jerdy|Holland|CB DM CM|186|4 80 57 59 74 78 81 74 58 73 1 3 4 29|70 60 36 58 58 58 56 73 75 66 79 83 81 73
i241187|Geertruida|Lutsharel|Holland|CB RB DM RM|186|5 78 70 62 70 75 78 77 72 76 1 3 2 26|79 70 30 63 52 66 56 87 78 69 74 77 81 73
i241509|Mauro Júnior||Brazil|LB DM RB LM|179|2 81 83 66 76 82 76 60 82 88 -1 3 4 27|58 74 73 68 69 63 76 55 40 90 75 80 77 77
i277809|Sano|Kodai|Japan|CM DM|179|6 77 67 62 75 81 70 68 79 86 1 3 3 22|51 68 58 61 64 62 70 67 59 83 77 78 73 67
i266237|Wanner|Paul|Austria|AM CM RW DM|179|19 76 72 66 74 77 57 66 77 80 -1 3 4 20|53 63 73 61 65 65 67 69 64 76 76 58 62 52
i206467|Pléa|Alassane|France|ST AM LW LM|179|16 77 73 78 80 79 38 69 74 72 1 3 4 33|72 79 73 70 78 78 82 81 73 75 78 39 38 53
i254789|Mijnans|Sven|Holland|AM CM DM|179|10 77 52 71 77 77 65 73 76 88 -1 3 3 26|67 74 74 52 79 67 77 69 69 76 75 66 64 64
i181458|Perišić|Ivan|Croatia|LW RW LM RM|179|11 81 74 80 81 79 68 77 74 84 1 5 4 37|76 85 75 77 79 77 82 84 75 73 77 68 68 71
i235663|Til|Guus|Holland|AM ST CM DM|179|9 78 79 77 74 74 65 76 75 83 1 3 3 28|77 67 64 66 75 80 65 77 73 68 77 68 61 74
i224241|Olij|Nick|Holland|GK|189|13 75 50 74 60 78 50 73 50 26 1 2 1 31|16 18 20 27 17 17 16 61 52 31 45 27 14 24 78 74 78 73 60
i251223|Pepi|Ricardo|United States|ST|179|7 78 71 80 61 73 46 73 75 75 1 2 3 23|87 47 51 70 72 85 66 82 74 69 61 48 40 67
i208574|Kostić|Filip|Serbia|LB LM|179|8 77 80 71 80 76 71 70 79 67 -1 2 3 33|60 83 78 66 78 62 82 75 69 69 78 72 75 76
i239978|Man|Dennis|Romania|RW RM|179|15 77 88 74 71 78 45 72 90 73 -1 2 4 28|67 70 68 71 74 74 69 84 72 80 65 40 48 67
i278661|Yarek||Spain|CB LB|186|17 77 70 52 65 68 77 76 62 73 -1 3 2 21|76 53 34 53 55 50 50 82 77 67 72 77 77 75
i270633|Flamingo|Ryan|Holland|CB|186|21 76 61 63 66 67 75 78 69 61 1 4 3 23|75 59 41 68 60 60 52 85 84 69 71 78 75 80
i269823|Bajraktarević|Esmir|Bosnia and Herzegovina|RW RM|179|23 74 78 66 69 79 44 61 83 67 -1 2 4 21|45 68 56 54 69 66 72 67 61 84 67 46 44 52
i275592|van Bommel|Ruben|Holland|LW LM|179|24 74 86 70 65 76 25 68 80 69 1 2 3 22|36 66 55 55 69 72 71 59 73 76 60 23 26 55
i241171|Obispo|Armando|Curaçao|CB|186|27 74 65 43 60 66 73 73 68 54 -1 2 2 27|76 41 58 39 41 35 41 86 82 69 74 74 71 72
i258753|Driouech|Couhaib|Morocco|LW LM|179|12 72 92 65 61 75 26 63 91 69 1 3 3 24|40 66 46 56 64 63 64 58 60 84 48 23 24 63
i260930|Sildillia|Kiliann|France|RB CB RM|179|14 72 64 30 61 67 73 73 69 71 1 3 2 24|73 65 30 41 29 26 50 80 75 65 57 71 76 71
i261422|Nagalo|Adamo|Burkina Faso|CB|186|18 69 70 29 53 61 68 78 68 72 1 3 2 23|67 35 26 26 25 25 38 80 83 60 69 66 71 71
i81320|Fernandez|Noah|Belgium|AM LB CM DM|179|20 67 71 57 67 71 53 61 73 63 -1 3 3 18|51 62 57 55 57 56 66 63 56 71 68 52 59 72
i277465|Babadi|Isaac|Holland|AM CM LW|179|22 67 71 53 60 73 43 59 79 72 1 4 3 21|42 46 41 52 45 55 62 59 56 84 60 42 52 49
i75139|Smolenaars|Tijn|Holland|GK|189|25 62 29 61 60 62 32 62 29 27 1 3 1 21|14 12 19 14 23 6 21 55 61 29 27 7 12 35 62 61 62 62 60`,
GAL: `i226300|Çakır|Uğurcan|Turkey|GK|189|1 80 53 76 81 82 54 80 53 42 1 3 1 30|14 15 20 23 19 13 18 70 69 64 60 25 18 34 80 76 82 80 81
i259754|Elmalı|Evren Eren|Turkey|LB LM|179|3 75 83 58 72 72 69 78 80 86 -1 2 2 26|62 75 47 49 56 57 74 81 76 79 72 69 70 71
i220793|Sánchez|Davinson|Colombia|CB|186|4 80 81 57 62 72 80 86 79 84 1 2 2 30|80 36 27 44 44 59 31 86 88 72 76 81 81 85
i229905|Bardakcı|Abdülkerim|Turkey|CB|186|5 79 55 50 70 69 79 85 56 82 -1 2 2 31|81 72 35 48 47 38 67 85 87 62 75 78 80 84
i234171|Sallai|Roland|Hungary|RB RM|179|2 78 80 70 72 76 75 77 80 82 1 4 4 29|63 76 45 66 65 73 58 79 74 76 68 77 76 77
i223959|Torreira|Lucas|Uruguay|DM CM|179|6 81 72 72 78 75 78 76 74 91 1 3 3 30|57 71 70 56 75 69 70 71 66 81 80 82 80 85
i212811|Lemina|Mario|Gabon|DM CM CB|179|13 78 73 67 74 74 78 84 70 76 1 4 3 32|80 69 66 68 72 59 77 89 88 73 77 79 75 82
i263205|Yılmaz|Barış Alper|Turkey|LM RM ST LW|179|9 80 93 75 72 80 69 86 93 92 1 4 4 26|70 71 50 58 70 74 70 89 82 86 69 68 68 89
i270571|Gabriel Sara||Brazil|CM DM AM|179|10 80 79 75 83 81 68 76 76 80 -1 4 4 27|68 82 79 68 76 72 84 79 73 79 85 65 66 79
i222492|Leroy Sané||Germany|RM LM RW LW|179|11 80 84 79 78 83 29 65 85 69 -1 2 4 30|49 76 80 65 78 78 83 63 64 87 70 30 29 65
i232293|Osimhen|Victor|Nigeria|ST|179|45 85 89 84 65 78 51 86 88 81 1 4 3 27|85 62 52 85 73 88 63 90 87 75 54 55 49 88
i211908|Güvenç|Günay|Turkey|GK|189|7 72 56 72 74 72 57 70 56 37 1 4 1 35|16 17 17 21 10 20 19 69 68 59 64 23 14 25 72 72 72 70 74
i239892|Akgün|Yunus|Turkey|AM RM LM RW|179|8 79 85 75 75 81 46 58 87 81 -1 3 4 26|52 70 67 67 77 75 78 58 47 89 72 44 50 59
i252802|Singo|Wilfried|Côte d Ivoire|CB RB|186|15 78 82 61 68 74 77 84 76 80 1 2 3 25|78 71 40 46 58 55 67 91 85 78 70 76 78 84
i186942|Gündoğan|İlkay|Germany|CM DM AM|179|16 78 52 77 80 77 69 64 50 61 1 4 3 35|47 77 78 79 77 76 84 56 63 59 81 73 70 70
i257084|Ugochukwu|Lesley|France|DM CM AM|179|17 76 65 62 70 72 74 76 64 73 1 3 3 22|75 60 45 56 62 61 67 81 78 57 73 75 76 74
i252293|Ismail Jakobs||Senegal|LB LM|179|19 75 89 58 64 74 71 75 88 77 -1 3 3 27|61 70 30 55 52 59 59 82 74 84 54 71 73 74
i235658|Victor Nelsson||Denmark|CB|186|21 74 53 43 59 65 75 76 51 74 1 2 2 27|69 50 38 53 41 36 52 78 75 61 66 76 78 78
i207790|Ayhan|Kaan|Turkey|DM CB RB|179|23 73 51 63 73 67 74 71 50 62 1 3 2 31|74 74 74 60 72 54 79 74 75 49 72 73 75 71
i262607|Karataş|Kazımcan|Turkey|LB LM|179|24 67 75 57 59 65 62 71 72 74 -1 2 2 23|61 62 40 55 63 48 61 73 69 73 58 62 61 71
i271211|Yılmaz|Jankat|Turkey|GK|189|27 66 27 65 60 68 26 65 27 21 -1 3 1 22|12 10 13 17 6 6 12 56 64 24 21 13 10 20 66 65 68 65 60
i70253|Ünyay|Arda|Turkey|CB RB|186|12 65 70 29 54 60 63 71 70 62 1 3 2 19|62 57 21 38 23 25 51 77 78 69 63 63 64 64
i278168|Aydın|Eyüp|Turkey|DM CM|179|14 64 65 54 65 66 60 66 66 67 -1 4 2 22|54 64 60 51 55 52 69 63 64 72 66 61 60 70
i78160|Renato Nhaga||Guinea-Bissau|CM DM|179|18 64 76 46 56 68 58 60 78 69 1 2 2 19|46 35 35 38 40 52 30 60 54 82 64 60 65 63
i83745|Güner|Can Armando|Argentina|RW LW RM LM|179|20 64 71 61 62 67 31 51 72 42 -1 4 3 18|40 60 67 74 65 56 75 55 56 72 61 40 28 48
i75892|Luş|Berat|Turkey|LW LM|179|22 62 80 56 56 66 26 49 83 51 1 3 3 19|41 58 39 54 54 56 50 54 49 81 56 30 24 43`,
FEN: `i210257|Ederson||Brazil|GK|189|1 82 64 81 90 81 64 83 64 44 -1 3 1 33|14 20 20 65 18 14 39 78 78 60 68 27 15 38 80 81 81 83 90
i208920|Aké|Nathan|Holland|CB LB DM|186|3 80 66 53 71 74 82 71 67 54 -1 3 2 31|80 63 59 53 56 48 64 82 75 66 75 83 82 78
i232363|Škriniar|Milan|Slovakia|CB|186|4 81 54 52 60 65 83 82 53 68 1 2 2 31|83 43 30 56 39 52 47 85 88 47 71 81 84 83
i219693|Diego Carlos||Brazil|CB|186|5 78 68 46 63 67 79 69 66 39 1 4 2 33|77 38 69 41 55 32 54 83 77 62 72 76 80 81
i227928|Nélson Semedo||Portugal|RB RM|179|2 77 80 63 71 78 73 73 81 78 1 3 4 32|59 76 43 38 65 62 66 76 69 80 69 75 76 77
i215914|Kanté|N Golo|France|DM CM|179|6 83 74 65 73 80 83 79 78 90 1 3 2 35|57 68 49 54 65 64 55 75 71 79 76 88 88 85
i236496|Guendouzi|Mattéo|France|DM CM|179|15 81 72 73 79 80 77 79 73 91 1 3 4 27|67 71 67 70 76 71 75 75 70 83 81 80 80 85
i246147|Greenwood|Mason|England|RM AM RW ST|179|9 83 83 85 78 84 37 63 82 79 -1 5 4 24|67 78 72 83 82 87 78 75 60 87 76 34 39 49
i220834|Marco Asensio||Spain|AM CM|179|10 82 73 81 82 82 44 63 75 75 -1 3 4 30|59 81 78 72 84 79 83 70 63 79 80 45 43 45
i212523|Anderson Talisca||Brazil|AM ST|179|16 81 78 83 80 81 40 73 75 73 -1 4 4 32|81 78 84 77 84 82 87 79 74 78 79 31 38 68
i192505|Lukaku|Romelu|Belgium|ST|179|7 82 77 82 75 73 41 78 70 57 -1 4 3 33|83 68 60 88 73 84 74 91 92 55 70 36 40 68
i241671|Livaković|Dominik|Croatia|GK|189|13 78 57 75 70 80 56 78 57 32 1 2 1 31|13 13 11 15 9 12 12 73 75 65 60 21 20 26 78 75 80 78 70
i223710|Muriqi|Vedat|Kosovo|ST|179|17 81 62 83 66 71 33 83 56 73 -1 4 3 32|90 45 58 84 81 85 58 89 91 37 64 28 31 74
i258580|Aktürkoğlu|Kerem|Turkey|LM ST LW AM|179|8 79 86 76 75 79 42 58 90 86 1 3 4 27|58 75 77 73 78 78 78 66 44 90 70 36 43 57
i224158|Amrabat|Sofyan|Morocco|DM CM|179|19 79 73 70 74 76 76 84 70 80 1 2 3 30|65 64 65 57 73 65 73 80 86 65 77 77 80 86
i260466|Yüksek|İsmail|Turkey|DM CM|179|21 77 74 59 70 75 76 79 77 85 1 3 3 27|73 63 58 48 66 53 69 83 73 81 73 80 81 83
i258168|Oosterwolde|Jayden|Holland|CB LB|186|23 76 88 42 64 72 75 81 86 80 -1 2 2 25|71 68 38 41 41 31 62 82 80 76 67 76 77 86
i260236|Nene|Dorgeles|Mali|RM LM RW LW|179|11 75 85 73 69 76 39 62 85 78 1 4 3 23|56 67 60 64 71 73 71 69 52 90 60 29 42 64
i264001|Aydın|Oğuz|Turkey|LM RM LW RW|179|24 74 84 70 68 76 56 67 84 78 1 4 3 25|51 71 51 68 67 70 70 71 62 84 66 50 58 66
i225403|Kahveci|İrfan Can|Turkey|RM DM CM RW|179|27 74 71 74 75 75 58 67 73 68 -1 3 3 31|52 77 78 58 81 70 80 60 66 75 75 62 59 68
i232119|Söyüncü|Çağlar|Turkey|CB|186|12 74 69 47 57 64 73 79 66 69 1 4 2 30|74 46 39 52 44 39 39 84 83 64 66 71 76 82
i190113|Günok|Mert|Turkey|GK|189|14 73 55 73 73 72 56 73 55 39 1 3 1 37|14 15 16 16 15 15 16 69 68 53 47 25 13 31 73 73 72 73 73
i262968|Brown|Archie|England|LB LM LW|179|18 73 87 54 68 73 65 80 82 85 -1 3 3 24|63 75 51 35 57 48 71 85 81 75 64 62 67 72
i252544|Mercan|Levent|Turkey|LB CM LM DM|179|20 73 74 63 74 73 68 68 75 72 -1 3 2 25|60 78 69 55 68 54 76 73 66 79 74 68 70 67
i243526|Müldür|Mert|Turkey|RB LB CB DM|179|22 73 76 54 65 72 70 75 78 79 1 4 2 27|73 67 37 58 61 46 63 85 73 80 62 67 72 72
i235889|Ünder|Cengiz|Turkey|RM RW|179|25 73 74 72 74 73 36 54 73 64 -1 4 4 29|60 77 66 70 71 70 82 68 55 73 73 29 33 37`,
BJK: `i223885|Nübel|Alexander|Germany|GK|189|1 80 49 75 79 82 48 77 49 39 1 4 1 29|13 15 20 16 18 18 20 70 74 34 48 20 14 23 81 75 82 77 79
i256033|Topçu|Emirhan|Turkey|CB LB|186|3 74 73 33 57 65 75 76 74 69 -1 2 2 25|72 53 37 48 33 35 45 85 79 69 68 71 77 74
i258575|Agbadou|Emmanuel|Côte d Ivoire|CB|186|4 77 80 50 63 65 76 81 69 68 1 3 2 29|75 48 45 46 40 51 49 79 89 51 76 76 77 78
i252339|Tiago Djaló||Portugal|CB|186|5 74 76 42 61 63 73 75 72 59 1 3 2 26|72 57 32 47 38 36 53 86 83 65 65 72 76 74
i237841|Murillo|Amir|Panama|RB CB RM|179|2 74 80 58 70 72 69 76 76 79 1 3 3 30|68 74 68 62 51 56 74 80 74 71 66 70 71 75
i226790|Ndidi|Wilfred|Nigeria|DM CM|179|10 75 64 65 71 72 73 80 61 80 1 4 3 29|71 72 60 56 64 61 59 79 78 66 72 74 74 83
i235407|Özcan|Salih|Turkey|DM CM|179|17 74 63 59 67 72 75 78 73 73 1 3 2 28|71 62 53 57 53 59 59 84 78 75 69 76 76 82
i207421|Trossard|Leandro|Belgium|LW LM|179|8 82 76 82 79 85 30 59 77 76 1 5 4 31|65 79 69 75 83 83 83 71 55 90 77 18 31 47
i243245|Kökçü|Orkun|Turkey|CM DM AM|179|6 82 72 80 84 80 70 80 76 90 1 5 3 25|41 81 82 81 85 78 82 68 75 79 85 74 74 82
i216860|Černý|Václav|Czech Republic|RM AM CM RW|179|11 77 85 72 71 77 39 65 87 89 -1 3 4 28|43 71 59 51 73 74 80 62 54 85 65 36 38 61
i246430|Vlahović|Dušan|Serbia|ST|179|9 81 77 84 69 75 35 84 76 75 -1 4 3 26|78 57 89 84 84 84 82 91 89 69 60 24 42 80
i245822|Alemdar|Doğan|Turkey|GK|189|13 68 38 66 66 69 38 70 38 31 1 2 1 23|12 14 10 10 5 7 10 60 65 35 24 6 11 19 67 66 69 70 66
i248712|Oh Hyeon Gyu||Korea Republic|ST|179|7 75 78 75 55 69 43 82 72 79 1 4 3 25|73 48 58 71 71 77 53 79 85 71 47 29 47 78
i229167|Rashica|Milot|Kosovo|RM LM RW LW|179|15 74 81 75 71 75 56 71 80 75 1 4 4 30|50 71 69 74 73 73 78 71 68 79 67 52 57 72
i212814|João Mário||Portugal|LM RM AM LW|179|16 74 65 72 76 77 60 64 67 68 1 4 3 33|55 74 67 84 71 71 75 66 65 76 72 60 60 56
i252308|Al Musrati|Ali|Libya|DM CM|179|19 74 43 66 68 66 72 77 36 65 1 2 2 30|71 60 48 57 68 61 43 66 84 46 75 74 72 76
i232144|Uduokhai|Felix|Germany|CB|186|21 74 69 39 55 61 74 78 68 65 -1 3 2 28|75 35 31 38 35 33 34 78 86 66 68 74 73 72
i274616|Kılıçsoy|Semih|Turkey|ST AM|179|23 73 69 74 67 77 32 67 72 59 1 4 4 21|65 64 58 66 69 76 69 74 69 69 67 26 29 72
i252208|Yılmaz|Rıdvan|Turkey|LB CM|179|24 72 86 56 66 74 66 59 86 73 -1 2 2 25|51 69 41 42 58 51 75 66 50 85 65 68 68 62
i273933|Ouattara|Kassoum|France|LB LM LW|179|27 72 77 44 65 69 66 68 76 75 -1 2 3 21|59 71 35 36 40 41 58 72 65 68 62 65 70 65
i266897|Olaitan|Junior|Benin|LM AM CM LW|179|12 71 80 67 69 71 61 78 81 79 1 3 3 24|60 70 62 59 70 65 67 83 78 84 68 59 68 73
i233053|Hadžiahmetović|Amir|Bosnia and Herzegovina|DM CM|179|14 71 51 60 72 68 68 70 53 76 1 3 2 29|64 70 69 61 67 52 72 59 69 64 73 70 68 69
i255934|Onana|Jean|Cameroon|CM DM CB|179|18 70 44 66 68 70 70 76 41 54 1 3 3 26|68 59 50 54 68 61 59 72 86 56 74 72 70 77
i271362|Özcan|Yasin|Turkey|CB LB DM|186|20 70 74 48 62 64 70 72 74 70 -1 2 2 20|65 60 34 49 40 44 58 78 73 62 65 66 73 71
i254296|Yılmaz|Kartal|Turkey|DM CM|179|22 69 67 52 72 68 65 68 66 71 1 3 3 25|60 74 72 53 62 42 76 69 67 71 72 72 64 67
i75470|Yaşar|Emir|Turkey|GK|189|25 58 21 63 63 58 23 55 21 21 1 3 1 20|12 12 14 11 8 8 12 48 56 21 26 10 14 17 56 63 58 55 63`,
CLT: `i258928|Sinisalo|Viljami|Finland|GK|189|1 71 29 69 69 73 27 69 29 27 1 3 1 24|12 14 13 14 7 8 14 58 64 46 18 10 13 45 71 69 73 69 69
i226491|Tierney|Kieran|Scotland|LB CB LM|179|3 77 76 61 75 75 75 72 77 67 -1 3 3 29|59 80 56 42 66 55 73 74 70 74 68 76 77 84
i228174|Carter-Vickers|Cameron|United States|CB|186|4 78 77 33 59 71 77 84 79 73 1 2 2 28|75 37 30 38 21 24 36 91 90 73 70 74 78 80
i246991|Scales|Liam|Republic of Ireland|CB|186|5 75 66 56 66 64 74 83 60 83 -1 2 2 28|78 53 35 32 55 50 55 86 86 58 72 72 74 73
i256107|Johnston|Alistair|Canada|RB RM|179|2 78 82 59 73 72 73 80 76 82 1 3 2 27|66 73 37 60 53 57 69 80 76 75 75 67 76 85
i243646|Nygren|Benjamin|Sweden|CM AM RW DM|179|8 75 73 75 76 73 63 73 75 86 -1 3 3 25|69 73 70 66 74 77 73 76 68 76 75 61 65 69
i211093|McGregor|Callum|Scotland|DM CM|179|6 77 74 75 75 79 71 77 76 92 -1 4 4 33|54 68 61 66 79 72 75 71 69 82 77 72 74 78
i255742|Hatate|Reo|Japan|CM AM|179|10 74 70 73 74 74 64 68 77 75 1 4 4 28|56 66 64 72 73 68 70 71 63 81 77 64 64 71
i234570|Jota||Portugal|LW RW LM RM|179|11 76 83 72 72 80 37 57 81 59 1 4 5 27|62 73 72 59 72 71 76 72 55 88 68 37 41 56
i243203|Høgh|Kasper|Denmark|ST|179|9 74 82 72 57 69 33 83 81 76 1 3 2 25|72 44 47 67 65 74 52 93 90 80 59 31 28 71
i260397|Yang Hyun Jun||Korea Republic|RW LW RM LM|179|7 73 82 70 69 74 40 69 80 77 1 4 4 24|64 68 59 62 69 69 72 75 62 87 64 30 37 74
i257237|Doohan|Ross|Scotland|GK|189|13 61 61 58 57 62 61 60 61 26 1 3 1 28|12 12 12 10 6 9 14 62 55 64 41 8 14 13 61 58 62 60 57
i235755|Trusty|Auston|United States|CB|186|15 74 76 47 56 60 72 82 72 80 -1 3 2 28|74 53 29 52 49 42 48 87 85 55 63 70 75 78
i198784|Oxlade-Chamberlain|Alex|England|CM DM LM AM|179|16 73 71 73 73 75 67 69 70 66 1 4 3 33|39 72 60 69 76 71 73 59 70 72 74 70 73 71
i245870|Hassan|Haissem|Egypt|RW RM|179|17 73 91 61 64 80 26 57 92 69 -1 3 3 24|40 66 50 64 59 63 64 65 59 92 62 20 31 33
i262525|McCowan|Luke|Scotland|CM AM DM|179|19 72 74 72 72 73 63 66 80 72 -1 3 3 28|54 67 71 70 70 71 74 70 62 81 72 63 66 67
i266446|Baur|Mika|Germany|CM LW DM LM|179|21 72 76 58 68 75 58 52 78 90 1 3 3 22|49 59 36 42 59 60 50 51 32 92 71 57 61 56
i200630|Forrest|James|Scotland|RW RM|179|23 72 74 69 69 72 49 52 72 48 1 4 3 35|47 70 51 64 68 67 70 57 51 77 58 50 47 56
i256383|Tounekti|Sebastian|Tunisia|LW LM|179|24 72 83 65 66 75 24 62 85 73 1 3 3 24|32 67 57 56 64 65 64 60 59 84 59 25 22 56
i234072|Ralston|Anthony|Scotland|RB CB RM|179|27 70 76 59 68 68 64 78 74 79 1 3 2 27|68 66 41 44 54 58 67 81 77 70 69 63 67 76
i257208|Balikwisha|Michel Ange|Congo DR|LW LM|179|12 70 81 68 67 71 53 65 82 76 1 4 4 25|38 65 56 55 69 68 66 60 56 83 68 62 60 73
i81724|Durán|Camilo|Colombia|LW RW ST LM|179|14 70 77 67 65 70 37 67 78 74 -1 2 3 24|51 64 45 50 65 70 66 69 64 60 58 35 35 64
i260951|Kenny|Johnny|Republic of Ireland|ST AM|179|18 70 82 69 54 66 33 71 79 66 1 5 2 23|69 49 46 66 63 71 50 81 73 74 52 24 39 71
i76125|Donovan|Colby|Scotland|RB CB RM|179|20 68 73 48 61 64 64 69 71 71 1 3 3 19|65 66 47 50 45 47 53 74 67 69 58 62 67 71
i263561|Murray|Dane|Scotland|CB|186|22 67 64 34 56 59 68 59 64 35 1 3 2 23|72 33 23 41 34 27 25 75 66 60 67 67 68 66`,
RAN: `i258585|Pandur|Ivor|Croatia|GK|189|1 72 37 69 66 76 39 70 37 32 1 3 1 26|11 14 10 14 7 6 14 48 44 54 28 6 10 21 73 69 76 70 66
i274057|Rommens|Tuur|Belgium|LB LM LW|179|8 71 68 47 65 69 67 65 64 68 -1 3 2 23|65 73 45 48 39 52 55 70 66 72 69 66 71 58
i263304|Fernandez|Emmanuel|Nigeria|CB|186|4 74 71 46 54 63 71 81 68 64 1 3 2 24|77 45 30 34 48 44 27 89 88 55 63 70 70 82
i238071|Sterling|Dujon|England|CB LB RB LM|186|5 73 75 51 67 70 71 75 72 67 1 3 3 26|67 68 34 43 42 50 60 79 76 72 71 71 72 80
i225793|Godfrey|Ben|England|CB RB LB|186|2 72 81 43 60 60 70 75 77 63 1 3 2 28|68 60 32 43 54 34 54 83 79 65 61 73 69 78
i239810|Raskin|Nicolas|Belgium|DM CM|179|6 79 73 69 76 78 75 74 78 84 1 4 3 25|73 68 67 58 75 68 69 80 65 82 78 74 79 82
i246006|Devlin|Cameron|Australia|DM CM|179|10 74 68 53 65 73 72 72 73 90 1 3 2 28|57 56 53 46 54 52 50 69 61 78 70 73 80 80
i232212|Penrice|James|Scotland|LB LM LW|179|3 71 77 51 70 71 64 66 78 75 -1 2 3 27|58 75 73 49 53 49 73 72 63 77 65 64 67 60
i259185|Aasgaard|Thelo|Norway|AM CM DM|179|21 71 67 70 71 72 46 63 65 71 1 4 3 24|61 66 73 55 71 70 72 69 66 71 70 48 46 44
i271716|Gassama|Djeidi|Mauritania|LM RM LW RW|179|11 74 83 71 66 77 26 62 81 64 1 4 4 22|55 72 57 58 70 75 63 74 66 81 58 18 26 46
i216218|Shankland|Lawrence|Scotland|ST AM|179|9 77 63 78 69 75 28 80 65 82 1 4 2 31|76 55 56 79 77 80 65 85 82 73 72 19 23 72
i225203|Kelly|Liam|Scotland|GK|189|13 67 29 66 67 69 33 66 29 32 1 3 1 30|16 13 20 13 20 20 20 42 37 53 49 24 14 27 68 66 69 66 67
i270866|Chermiti|Youssef|Portugal|ST|179|7 74 73 71 58 71 33 73 72 71 1 3 2 22|75 45 40 67 61 76 54 78 79 59 60 33 25 61
i258483|Neil|Dan|England|DM CM|179|15 73 72 64 70 72 68 77 74 91 1 4 2 24|62 66 51 57 65 66 71 74 70 76 71 67 70 78
i253970|Barron|Connor|Scotland|DM CM|179|16 72 70 61 72 69 66 74 68 90 1 4 3 24|52 69 61 49 72 52 76 65 66 61 75 65 67 78
i212516|Souttar|John|Scotland|CB|186|17 72 73 48 64 70 70 76 69 66 1 4 2 29|75 50 41 49 47 42 61 85 83 63 74 68 70 70
i74207|Nedeljković|Kosta|Serbia|RB RM|179|19 71 78 44 65 69 68 66 80 67 1 2 2 20|61 69 51 45 44 42 65 75 64 68 61 69 69 69
i274191|Yokota|Daisuke|Japan|RW AM RM CM|179|23 71 82 60 67 77 46 49 81 75 -1 3 4 26|30 60 55 61 51 64 68 45 34 90 66 53 45 53
i269953|Miovski|Bojan|North Macedonia|ST|179|24 71 72 71 62 69 28 73 68 79 -1 4 3 27|72 54 52 80 65 71 69 79 71 67 60 24 26 67
i255137|Cifuentes|José|Ecuador|CM DM|179|27 70 71 61 67 72 69 78 67 77 1 4 3 27|68 56 34 37 59 60 63 78 79 83 66 63 72 75
i234229|McCrorie|Ross|Scotland|RB LB RM LM|179|12 70 76 53 61 67 67 84 73 91 1 3 2 28|66 55 56 47 56 52 50 82 81 67 64 65 70 82
i252148|Chukwuani|Tochi|Denmark|CM DM|179|14 69 70 62 66 71 64 73 68 82 1 4 2 23|58 61 51 48 61 62 55 71 71 78 66 64 66 66
i87524|Dragojević|Vanja|Serbia|DM CM|179|18 69 62 50 61 60 68 68 64 68 1 4 3 20|58 46 48 41 46 52 42 68 70 68 64 70 71 64
i76784|Curtis|Findlay|Scotland|LW RM LM|179|20 69 63 66 67 69 36 51 61 55 1 3 3 19|54 69 51 54 63 71 61 53 47 58 65 32 28 57
i262361|Cameron|Lyall|Scotland|CM AM DM|179|22 68 77 65 67 68 59 57 82 72 1 4 3 23|51 60 50 50 69 62 64 56 50 77 66 57 66 57`,
HIL: `i209981|Bounou|Yassine|Morocco|GK|189|1 82 38 82 76 86 38 81 38 43 -1 2 1 35|14 15 19 24 19 14 12 65 69 47 44 12 18 25 80 82 86 81 76
i232656|Hernández|Theo|France|LB LM|179|3 82 89 78 78 82 76 83 87 85 -1 3 4 28|76 81 74 74 76 75 80 92 82 80 70 77 80 83
i201024|Koulibaly|Kalidou|Senegal|CB|186|4 82 72 48 62 66 82 83 63 67 1 4 3 35|82 50 39 50 38 43 53 88 90 39 64 81 83 83
i245751|Tombakti|Hassan|Saudi Arabia|CB|186|5 74 83 36 59 64 76 74 81 72 1 3 2 27|67 45 31 44 31 35 50 77 80 73 72 75 78 62
i241938|Al Dawsari|Nasser|Saudi Arabia|CM DM LB LM|179|2 69 70 62 71 69 66 73 70 73 -1 2 3 27|49 73 49 60 66 59 73 66 71 79 73 65 70 78
i224293|Rúben Neves||Portugal|DM CM CB|179|8 85 60 75 87 79 78 80 58 91 1 4 3 29|57 87 81 85 83 66 88 70 77 73 88 79 79 76
i220075|Kanno|Mohammed|Saudi Arabia|CM DM CB|179|6 74 73 72 73 74 70 76 61 81 1 3 3 31|80 65 70 66 72 71 61 83 77 72 78 67 77 67
i210602|Al Dawsari|Salem|Saudi Arabia|LM LW|179|10 80 86 72 75 83 55 80 87 88 1 5 4 35|51 75 60 50 72 72 68 71 76 86 73 50 57 81
i223848|Milinković-Savić|Sergej|Serbia|CM DM AM ST|179|11 84 61 79 81 80 77 89 58 90 1 5 4 31|86 71 84 64 80 78 82 88 92 57 85 76 75 79
i251954|Summerville|Crysencio|Holland|LM RW LW RM|179|9 78 89 74 70 82 36 54 91 74 1 3 3 24|50 74 65 69 66 78 74 67 35 91 53 18 38 75
i165153|Benzema|Karim|France|ST|179|7 82 69 81 81 81 37 72 72 65 1 4 4 38|81 75 72 66 79 82 82 80 78 71 76 39 23 62
i210923|Al Owais|Mohammed|Saudi Arabia|GK|189|13 69 49 61 56 74 51 62 49 35 -1 2 1 34|20 14 16 19 12 20 16 65 62 62 26 24 20 45 75 61 74 62 56
i75598|Meïté|Mohamed Kader|Côte d Ivoire|ST|179|15 72 67 72 53 68 24 71 62 56 1 3 3 18|75 45 45 63 69 74 57 85 89 61 45 18 23 42
i225976|Mandash|Sultan|Saudi Arabia|RM RW LW LM|179|16 70 82 63 63 73 48 64 81 76 -1 3 3 31|45 66 49 62 60 65 64 66 61 84 58 40 49 58
i228783|Lajami|Ali|Saudi Arabia|CB|186|17 69 76 49 60 60 67 76 79 78 1 4 2 30|64 47 51 60 38 49 53 80 73 79 72 70 66 78
i256331|Al Harbi|Muteb|Saudi Arabia|LB LM RB CM|179|19 68 93 54 63 68 58 63 92 82 -1 1 3 26|43 63 38 41 45 58 61 67 62 87 59 61 60 40
i229851|Al Bulayhi|Ali|Saudi Arabia|CB|186|21 68 40 42 43 41 65 76 34 55 -1 1 2 36|75 30 23 40 25 49 30 82 83 34 42 66 66 82
i245268|Al Yami|Hamad|Saudi Arabia|RB RM RW|179|23 66 85 56 59 65 58 61 84 73 1 3 3 27|54 62 54 57 55 56 54 72 62 78 56 60 61 41
i279627|Bouabré|Saïmon|France|LM AM RM LW|179|24 66 71 57 63 74 41 52 74 60 1 3 4 20|46 56 48 51 55 53 65 54 48 84 61 43 45 52
i279000|Akçiçek|Yusuf|Turkey|CB|186|27 66 64 36 50 57 65 74 61 72 -1 4 2 20|63 33 23 36 35 32 39 82 76 65 60 61 66 69
i277233|Mahzari|Mohammed|Saudi Arabia|RB CM LB RM|179|12 65 78 47 54 58 61 72 80 81 1 3 2 24|48 53 42 37 44 48 48 67 64 70 55 61 67 82
i73855|Hawsawi|Murad|Saudi Arabia|CM DM CB|179|14 63 68 54 64 65 57 67 65 64 -1 3 2 25|51 63 50 39 61 50 55 66 71 67 70 59 61 60
i245276|Al Rubaie|Mohammed|Saudi Arabia|GK|189|18 62 35 57 60 64 37 58 35 34 1 2 1 29|23 21 22 22 18 15 21 60 63 38 39 24 22 31 68 57 64 58 60
i246381|Al Habashi|Nawaf|Saudi Arabia|LM LW ST|179|20 62 83 52 52 64 36 66 82 70 1 4 3 28|57 55 38 47 45 56 43 79 73 82 49 25 37 41
i82925|Dahal|Sabri|Saudi Arabia|RM LM RW LW|179|22 62 74 53 54 65 32 55 73 60 1 3 3 18|38 58 46 49 51 57 53 54 58 77 48 25 35 40
i270000|Al Anzi|Abdullah|Saudi Arabia|AM LM CM LB|179|25 58 71 51 53 58 25 55 68 63 1 3 2 23|41 45 31 39 52 53 38 53 61 69 55 18 27 32`,
ITT: `i241727|Rajković|Predrag|Serbia|GK|189|1 77 33 75 72 79 29 77 33 26 1 2 1 30|13 13 10 20 10 9 14 61 66 32 41 10 10 25 77 75 79 77 72
i210843|Kadish|Hassan|Saudi Arabia|LB CB DM|179|3 70 76 49 62 62 66 77 77 88 -1 3 2 33|73 62 55 40 53 43 51 87 76 61 67 65 66 61
i200888|Danilo Pereira||Portugal|CB|186|4 82 52 64 68 71 82 85 45 81 1 3 3 34|84 56 53 58 67 58 54 82 88 58 70 84 81 81
i259190|Lopy|Dion|Senegal|DM CM CB|179|5 73 76 62 69 73 71 81 76 79 1 3 2 24|70 63 45 55 62 60 60 85 83 69 75 72 73 76
i242156|Al Shanqeeti|Muhannad|Saudi Arabia|RB LB CM|179|2 72 83 49 64 67 66 71 80 80 1 3 2 27|54 72 28 35 37 53 58 72 68 76 63 68 71 67
i270613|Doumbia|Mahamadou|Mali|CM DM AM|179|6 71 77 69 68 80 62 72 82 73 1 4 4 22|49 59 54 54 76 66 66 73 72 87 72 65 62 70
i232901|Ali|Mukhtar|Saudi Arabia|DM CM|179|10 68 65 56 67 68 59 72 65 80 1 3 3 28|38 48 61 47 57 55 64 59 74 72 73 63 61 60
i225953|Bergwijn|Steven|Holland|AM LM LW CM|179|8 78 81 76 75 82 41 71 82 70 1 1 4 28|60 76 65 74 76 74 80 74 77 77 66 33 36 57
i234906|Aouar|Houssem|Algeria|AM CM DM ST|179|7 78 68 74 75 81 65 67 71 72 1 3 4 28|65 65 70 79 71 76 80 72 64 77 76 68 64 68
i241852|Diaby|Moussa|France|RM RW LM LW|179|11 82 94 69 76 85 44 59 94 81 -1 3 4 27|41 79 56 60 72 67 75 61 46 91 74 48 36 62
i235410|En-Nesyri|Youssef|Morocco|ST|179|9 80 78 81 62 70 35 81 72 79 -1 3 3 29|86 60 56 70 75 84 65 91 83 70 58 33 31 76
i279593|Al Absi|Mohammed|Saudi Arabia|GK|189|13 58 17 58 55 62 21 53 17 21 1 2 1 23|14 10 12 16 6 8 13 47 56 25 28 6 10 25 58 58 62 53 55
i263828|Roger Fernandes||Portugal|LM RM LW RW|179|15 75 90 67 66 78 57 61 89 71 -1 4 3 20|48 71 52 58 66 69 62 67 55 91 64 61 58 60
i273546|Ilenikhena|George|Nigeria|ST|179|16 72 79 70 56 71 27 62 76 62 -1 3 3 20|73 42 45 68 66 70 59 84 73 72 54 17 28 28
i272303|Al Sahafi|Marwan|Saudi Arabia|LW ST RW LM|179|17 69 88 65 58 70 47 60 90 64 1 3 3 22|48 60 40 43 65 68 42 76 58 79 46 46 53 55
i238043|Al Obud|Abdulrahman|Saudi Arabia|RM LM RW LW|179|19 69 91 61 59 71 45 59 91 63 1 2 3 31|48 61 37 44 55 65 56 71 62 83 57 47 38 45
i277022|Simić|Jan-Carlo|Serbia|CB|186|21 69 67 30 46 49 69 69 64 52 1 3 2 21|63 26 21 28 21 35 27 75 78 51 53 66 71 68
i221658|Sharahili|Ahmed|Saudi Arabia|CB|186|23 68 66 33 60 63 67 69 65 57 -1 3 2 32|73 62 26 41 27 31 57 73 76 69 64 68 68 66
i211173|Al Shehri|Saleh|Saudi Arabia|ST|179|24 68 63 66 52 63 28 73 62 66 1 3 2 32|73 38 37 75 55 69 52 82 80 67 44 20 19 61
i268874|Ortega|Bryant|Venezuela|DM CM AM|179|27 66 73 61 64 66 60 57 77 81 1 3 3 23|50 58 41 45 61 67 53 54 42 69 67 62 61 63
i259426|Al Ghamdi|Ahmed|Saudi Arabia|LM RM AM LW|179|12 66 80 62 59 70 42 61 80 63 1 4 3 24|50 60 47 40 67 62 60 69 62 81 57 41 42 56
i225087|Al Sagour|Fawaz|Saudi Arabia|RB LB RM|179|14 64 89 46 58 61 54 64 88 86 1 3 2 30|46 59 36 48 33 49 51 60 60 84 55 55 55 48
i256130|Abdi|Faris|Saudi Arabia|LB|179|18 64 74 39 51 60 58 73 75 75 -1 3 2 27|52 58 33 34 37 35 42 75 80 63 47 56 64 52
i263884|Al Mousa|Saad|Saudi Arabia|CB|186|20 64 53 25 53 55 64 71 53 65 1 3 2 23|60 41 29 39 24 20 29 71 78 56 61 64 66 59
i241963|Al Ghamdi|Hamed|Saudi Arabia|CM AM DM|179|22 61 68 62 62 69 51 43 69 61 1 3 2 27|46 64 51 43 68 62 56 51 35 85 65 50 56 36
i271569|Al Mermesh|Osama|Saudi Arabia|GK|189|25 55 40 51 50 59 39 50 40 20 1 3 1 23|13 12 11 13 9 9 13 50 54 41 25 14 12 20 56 51 59 50 50`,
NAS: `i73562|Bento||Brazil|GK|189|1 80 39 71 78 83 39 81 39 19 1 2 1 27|13 11 13 15 9 5 14 61 58 34 23 9 13 22 80 71 83 81 78
i253440|Yahya|Ayman|Saudi Arabia|LB RM LM RW|179|16 70 85 62 61 69 65 69 84 77 -1 3 3 25|56 59 51 45 58 66 49 74 63 74 56 65 67 72
i204525|Iñigo Martínez||Spain|CB LB|186|4 83 70 56 72 67 82 83 67 74 -1 3 2 35|82 57 71 40 73 42 72 87 85 63 81 83 83 86
i243854|Simakan|Mohamed|France|CB RB|186|5 82 78 43 66 70 83 83 74 81 1 3 2 26|82 60 32 47 33 39 55 90 85 67 71 82 85 81
i254685|Boushal|Nawaf|Saudi Arabia|LB RB LM RM|179|3 71 84 45 58 68 66 74 84 84 1 3 2 26|42 65 42 47 48 42 58 74 68 80 51 70 70 74
i255566|Samú Costa||Portugal|DM CM|179|6 78 63 66 69 70 77 80 65 86 -1 2 2 25|78 58 52 54 72 61 47 82 76 67 75 76 79 81
i272829|Ângelo||Brazil|CM LM RM DM|179|10 76 85 66 74 82 63 63 86 66 -1 2 5 21|42 68 57 63 73 65 77 69 70 89 77 74 72 40
i208722|Mané|Sadio|Senegal|LM RM ST LW|179|8 82 81 81 78 85 44 75 82 78 1 4 4 34|78 77 69 75 77 81 77 87 73 84 71 35 42 75
i242444|João Félix||Portugal|AM ST LW LM|179|9 83 81 81 79 84 45 71 83 77 1 4 5 26|69 76 71 73 79 82 83 78 66 89 72 45 47 72
i213345|Coman|Kingsley|France|RM LM RW LW|179|11 83 87 75 79 87 30 64 89 72 1 3 5 30|61 80 70 65 72 73 83 78 68 90 73 24 27 38
i20801|Cristiano Ronaldo||Portugal|ST|179|7 84 67 88 75 78 33 75 65 70 1 4 4 41|87 76 79 93 84 89 78 93 81 69 69 29 31 61
i255368|Al Aqidi|Nawaf|Saudi Arabia|GK|189|13 71 46 68 73 73 47 65 46 29 1 3 1 26|19 15 10 14 8 7 14 65 64 45 34 10 11 19 74 68 73 65 73
i241197|Al Amri|Abdulelah|Saudi Arabia|CB|186|15 73 68 36 53 51 71 81 63 76 1 2 2 29|78 50 32 45 32 30 29 93 81 56 63 72 70 85
i232477|Al Ghannam|Sultan|Saudi Arabia|RB RM|179|2 71 83 60 71 72 62 70 84 85 1 4 3 32|56 75 49 52 57 59 70 66 63 77 68 68 62 69
i237721|Al Khaibari|Abdullah|Saudi Arabia|DM CM|179|17 69 73 43 62 64 66 74 76 85 1 3 3 30|53 54 39 40 47 35 44 71 69 66 65 65 70 72
i242223|Al Hamdan|Abdullah|Saudi Arabia|ST AM LW CM|179|19 66 74 65 65 62 41 69 73 64 1 4 2 26|63 64 60 64 61 68 58 78 74 67 60 31 37 61
i242863|Al Hassan|Ali|Saudi Arabia|DM CM|179|21 65 69 53 59 64 60 71 69 71 1 3 2 29|54 46 37 43 48 57 50 69 72 63 65 62 64 69
i255837|Al Sharari|Nader|Saudi Arabia|CB RB DM|186|23 65 71 25 48 47 64 73 60 72 1 3 2 30|59 42 28 33 15 21 21 81 78 83 55 65 66 62
i260343|Al Nasser|Saad|Saudi Arabia|LB LM CM LW|179|24 64 83 57 56 66 56 69 84 75 -1 3 3 25|53 58 44 45 56 57 54 65 67 79 54 56 61 67
i270001|Al Najdi|Salem|Saudi Arabia|LB|179|27 62 68 35 48 57 61 61 68 66 -1 3 2 23|57 52 32 30 34 38 35 64 59 56 51 60 61 61
i245502|Al Najjar|Raghid|Saudi Arabia|GK|189|12 61 33 57 58 61 32 59 33 25 1 2 1 29|10 11 10 17 9 6 14 54 60 32 27 8 10 17 64 57 61 59 58
i233961|Al Najai|Sami|Saudi Arabia|AM RM LM CM|179|14 61 64 59 59 65 54 64 63 69 1 4 3 29|59 61 50 50 58 61 57 66 66 68 60 55 53 52
i83620|Abdulkareem|Haydeer|Iraq|CM DM|179|18 61 65 57 61 58 57 66 62 56 -1 3 2 22|49 55 44 49 56 60 50 64 75 55 63 58 57 58
i79494|Al Jaber|Abdulmalik|Saudi Arabia|CM DM|179|20 59 58 50 58 60 47 59 62 63 1 2 2 22|45 49 46 48 54 47 51 54 58 59 61 56 49 58
i255369|Marran|Mohammed|Saudi Arabia|ST RM|179|22 58 63 57 41 56 20 55 61 59 -1 3 2 25|56 30 28 55 48 63 36 70 59 72 35 15 16 38
i272828|Qasheesh|Majed|Saudi Arabia|LB LM LW|179|25 56 76 26 40 52 50 48 75 71 -1 3 2 24|37 45 28 29 22 25 32 50 40 69 33 54 50 41`,
AHL: `i234642|Mendy|Édouard|Senegal|GK|189|1 81 33 77 77 81 34 80 33 36 1 2 1 34|10 10 14 13 9 5 13 64 72 50 54 13 11 22 83 77 81 80 77
i270331|Hawsawi|Zakaria|Saudi Arabia|LB LM LW|179|3 68 91 37 58 73 59 66 90 65 -1 3 3 25|44 61 31 29 37 33 41 67 62 81 51 61 64 77
i247257|Ibañez||Brazil|CB RB|186|4 83 87 48 58 69 83 86 87 85 1 2 3 27|83 38 35 46 49 44 42 95 86 72 64 85 84 86
i238160|Demiral|Merih|Turkey|CB|186|5 80 72 41 53 61 80 83 70 72 1 2 2 28|81 31 23 41 38 34 48 90 87 68 64 79 79 85
i242506|Majrashi|Ali|Saudi Arabia|RB CM|179|2 72 87 44 52 65 67 77 88 82 1 3 3 26|54 61 29 31 48 36 42 78 73 82 51 68 76 82
i255074|Bondarenko|Artem|Ukraine|AM CM DM|179|6 77 75 71 76 76 63 64 73 70 -1 2 3 26|62 71 66 69 71 72 73 71 60 70 74 67 64 64
i275137|Atangana|Valentin|France|DM CM|179|10 75 69 58 67 74 72 72 74 80 1 3 2 21|62 52 44 49 55 62 49 73 67 83 72 74 76 76
i239482|Galeno||Brazil|LM LW|179|8 81 91 77 76 82 45 70 90 86 1 3 4 28|41 74 70 61 80 75 85 69 68 90 66 51 46 56
i238545|Al Brikan|Feras|Saudi Arabia|ST LM AM LW|179|7 73 81 69 61 69 47 76 85 87 -1 3 3 26|75 61 34 73 59 72 45 91 80 72 54 43 42 50
i244778|Trincão||Portugal|AM RM RW CM|179|11 83 80 81 80 84 40 72 80 85 -1 2 4 26|66 77 75 71 82 82 84 79 73 84 77 37 36 50
i212228|Toney|Ivan|England|ST|179|9 83 75 84 71 77 52 84 73 77 1 3 3 30|85 63 75 94 73 88 65 92 88 70 65 52 51 83
i263867|Al Sanbi|Abdulrahman|Saudi Arabia|GK|189|13 61 45 55 54 64 43 62 45 28 1 3 1 25|15 10 13 14 13 8 12 47 44 45 28 9 10 26 60 55 64 62 54
i87127|Spertsyan|Eduard|Armenia|AM LW RW CM|179|15 73 67 70 73 73 44 59 65 69 1 3 3 26|44 75 49 69 68 70 64 54 56 70 77 55 44 57
i78049|Kinteh|Abubacarr Sedi|Gambia|CB|186|16 71 81 26 49 58 67 83 78 72 -1 3 2 19|64 28 22 40 21 22 31 88 92 56 62 66 70 74
i263182|Al Johani|Ziyad|Saudi Arabia|DM CM|179|17 68 68 53 64 66 63 68 68 74 -1 4 2 24|51 60 43 55 52 54 47 64 66 62 67 65 67 67
i81383|Matheus Gonçalves||Brazil|LM RM AM LW|179|19 67 74 58 61 73 35 57 75 68 -1 3 4 21|31 57 56 46 61 58 63 54 58 84 56 42 39 39
i83066|Ricardo Mathias||Brazil|ST|179|21 67 54 67 49 62 26 71 39 60 1 4 2 20|70 39 35 57 59 70 43 71 83 48 37 21 22 55
i262272|Abu Al Shamat|Saleh|Saudi Arabia|LM RM AM LW|179|23 66 77 55 58 73 35 48 80 61 1 3 4 24|33 59 51 57 58 54 58 50 45 88 55 35 34 40
i260010|Balobaid|Saad|Saudi Arabia|LB LM|179|24 65 82 42 50 61 58 65 80 78 -1 2 2 26|38 64 54 36 42 41 52 50 57 71 42 61 63 73
i264203|Hamed|Rayan|Saudi Arabia|CB RB DM|186|27 64 67 30 51 54 65 66 69 63 1 3 2 24|61 45 38 35 25 31 32 79 69 59 58 62 68 58
i70584|Masoud|Naif|Saudi Arabia|DM CM LB|179|12 62 61 48 55 51 60 69 58 74 1 3 2 25|52 45 47 39 58 41 42 61 69 58 58 61 62 64
i277318|Abdulrahman|Mohammed|Saudi Arabia|RB RM|179|14 62 77 34 45 54 58 61 77 69 1 3 2 23|52 58 30 35 35 32 47 68 61 71 35 58 60 48
i75111|Sulaiman|Mohammed|Saudi Arabia|LB RB CB DM|179|18 62 65 35 46 50 62 68 66 62 1 3 2 22|58 49 25 30 24 39 24 71 72 65 48 59 65 64
i261357|Radif|Abdullah|Saudi Arabia|ST RW LW AM|179|20 61 84 57 43 57 31 69 88 64 1 3 3 23|59 39 31 54 45 61 33 85 76 73 32 25 27 55
i276116|Al Mutairi|Meshal|Saudi Arabia|LW RW RB LM|179|22 60 72 54 54 61 24 49 72 58 1 3 3 27|49 57 38 42 48 58 43 53 49 67 52 19 23 39
i277459|Abdo|Abdullah|Saudi Arabia|GK|189|25 51 42 51 48 51 41 52 42 21 1 3 1 24|13 11 12 17 8 10 10 56 60 34 24 14 14 19 52 51 51 52 48`,
LAG: `i242703|Marcinkowski|JT|United States|GK|189|1 66 21 65 67 65 22 65 21 40 1 2 1 29|15 11 13 18 7 7 12 56 68 23 36 11 13 43 65 65 65 65 67
i258095|Aude|Julián|Argentina|LB CM|179|3 66 72 46 61 72 60 62 74 70 -1 4 3 23|47 62 38 42 47 41 37 61 59 77 66 61 63 62
i233400|Glesnes|Jakob|Norway|CB|186|4 72 52 55 56 61 73 79 54 91 1 3 2 32|70 44 61 38 76 36 31 81 76 41 67 72 77 72
i247038|Haak|Justin|United States|CB DM CM|186|5 68 56 41 60 64 68 70 52 65 1 3 2 24|64 45 32 42 40 38 54 69 73 57 66 72 68 69
i233169|Yamane|Miki|Japan|RB RM|179|2 70 74 61 64 70 65 71 71 78 1 4 2 32|63 65 38 43 63 58 48 74 70 73 66 65 67 64
i188350|Reus|Marco|Germany|AM CM DM|179|8 78 53 81 81 79 52 61 56 63 1 4 4 37|44 81 84 81 80 81 86 56 66 68 76 55 47 48
i199564|Sergi Roberto||Spain|DM CM|179|6 75 68 63 79 75 73 55 68 59 1 3 3 34|68 78 60 57 66 63 78 63 48 66 78 76 71 66
i241162|Paintsil|Joseph|Ghana|LM ST LW AM|179|10 73 91 69 65 76 35 66 92 77 1 2 4 28|51 67 70 68 69 70 72 75 68 93 53 34 28 47
i221797|Thommy|Erik|Germany|AM RW CM RM|179|11 72 75 68 71 73 50 52 76 64 1 3 3 32|49 71 72 57 70 66 76 60 52 78 68 61 64 37
i221992|Lozano|Hirving|Mexico|LW RW LM RM|179|9 74 75 74 71 76 41 49 72 49 1 3 3 31|62 71 65 72 74 73 72 59 41 81 65 45 35 64
i242816|Riqui Puig||Spain|CM AM ST|179|7 74 58 71 74 80 50 44 60 49 1 3 3 27|49 60 51 55 74 72 69 44 32 78 79 53 55 66
i275032|Mićović|Novak|Serbia|GK|189|13 64 28 63 64 63 25 62 28 20 1 2 1 24|13 12 12 13 7 7 13 52 57 27 27 6 11 18 63 63 63 62 64
i242998|Klauss||Brazil|ST|179|15 72 64 73 62 66 36 86 57 83 1 3 3 29|78 58 57 75 70 72 46 87 90 57 61 33 26 77
i245538|Furuhashi|Kyogo|Japan|ST|179|16 70 83 69 66 72 47 64 85 83 1 5 3 31|68 61 64 65 68 68 70 73 51 86 65 41 46 69
i70335|Sanabria|Lucas|Uruguay|DM CM|179|17 67 63 56 62 66 64 65 62 66 1 3 2 22|48 55 48 45 54 55 46 59 64 62 65 65 67 67
i273826|Garcés|Carlos Emiro|Colombia|CB RB|186|19 67 89 35 47 50 66 74 87 72 1 2 2 24|66 37 35 38 33 38 36 87 77 67 52 66 67 66
i191648|Yoshida|Maya|Japan|CB|186|21 67 46 41 54 61 65 74 49 68 1 4 2 38|68 36 33 54 41 34 38 73 81 55 61 64 67 64
i247308|Nelson|John|United States|LB LM|179|23 66 81 27 48 60 61 62 79 72 -1 3 2 28|43 59 25 37 27 25 50 62 62 62 39 61 64 51
i239944|Taylor|Robert|Finland|LW LM RM RW|179|24 65 71 65 65 67 49 60 72 49 1 3 3 31|40 64 57 55 66 63 68 58 63 79 67 43 51 68
i77474|Wynder|Elijah|United States|CM AM DM|179|27 64 56 53 60 65 54 59 52 63 1 2 2 23|48 50 42 44 58 52 47 52 59 76 61 58 60 58
i260421|Parente|Isaiah|United States|CM DM AM CB|179|12 60 51 53 61 65 61 38 63 34 1 3 2 26|52 52 60 54 53 51 62 43 33 68 61 62 64 53
i77486|Miller|Harbor|United States|LM LW|179|14 60 68 36 56 58 54 51 69 73 1 1 3 19|48 58 40 38 30 40 38 46 44 71 61 50 58 44
i75238|Ramos Jr|Rubén|United States|AM CM|179|18 58 59 45 54 59 37 46 54 41 1 3 2 19|37 38 44 41 41 46 42 40 50 54 55 27 43 42
i241091|Scott|Brady|United States|GK|189|20 57 33 60 54 56 32 59 33 21 1 2 1 27|12 12 10 12 6 7 15 40 44 38 22 14 11 26 58 60 56 59 54
i274267|Rindov|Chris|United States|CB|186|22 57 55 25 29 34 59 67 55 63 1 3 2 24|51 29 28 37 24 18 20 66 79 45 30 56 63 43
i83335|Dalgado|Riley|United States|LB|179|25 53 61 28 34 48 50 54 65 58 -1 3 2 20|44 45 25 37 24 28 32 46 54 59 27 47 59 52`,
MIA: `i247228|St. Clair|Dayne|Canada|GK|189|1 73 27 68 61 75 27 73 27 26 -1 3 1 29|11 14 13 10 8 5 10 55 59 39 26 9 10 29 73 68 75 73 61
i245279|Reguilón||Spain|LB|179|3 72 75 58 70 73 70 63 76 62 -1 3 3 29|69 72 43 42 60 54 75 73 58 74 69 71 71 75
i200145|Casemiro||Brazil|DM CM|179|4 83 35 74 80 69 83 78 35 68 1 3 2 34|93 73 70 66 78 70 75 78 79 40 85 77 84 88
i274396|Micael||Brazil|CB|186|5 69 73 27 53 57 67 78 68 78 -1 2 2 26|62 30 24 39 23 21 31 78 82 63 70 65 70 66
i247156|Mura|Facundo|Argentina|RB RM LB RW|179|2 71 83 63 66 70 65 71 84 79 1 3 3 27|60 71 50 47 69 60 55 78 68 76 59 62 69 69
i260056|Segovia|Telasco|Venezuela|CM LM AM LW|179|8 71 71 67 67 72 59 67 71 71 1 3 3 23|40 60 42 55 66 70 55 59 65 70 66 68 62 70
i212616|De Paul|Rodrigo|Argentina|CM DM RM AM|179|7 83 75 77 83 83 75 83 74 88 1 3 4 32|58 78 76 66 83 74 84 76 79 77 84 79 79 86
i158023|Messi|Lionel|Argentina|AM ST RW RM|179|10 89 76 87 89 90 33 63 82 70 -1 4 4 39|60 87 93 73 86 89 92 69 68 82 87 40 35 38
i266624|Allende|Tadeo|Argentina|RM LM ST RW|179|6 71 83 76 63 70 36 72 82 81 1 4 3 27|70 64 55 60 79 74 53 83 72 79 64 27 37 58
i176580|Suárez|Luis|Uruguay|ST AM|179|11 78 51 81 74 76 41 75 52 53 1 4 3 39|82 71 79 81 80 80 80 75 81 64 70 35 38 87
i237248|Berterame|Germán|Mexico|ST RW LW|179|9 77 76 77 69 76 34 73 78 79 1 3 2 27|78 75 69 65 74 80 57 87 74 75 48 26 19 57
i247121|Barraza|Luis|United States|GK|189|13 64 30 62 69 63 27 64 30 30 1 3 1 29|14 13 13 17 5 8 14 58 69 30 33 8 13 29 64 62 63 64 69
i71003|Bright|Yannick|Italy|DM CM|179|15 71 70 36 61 62 70 70 71 63 1 3 2 24|50 52 29 38 36 35 35 70 74 63 67 70 74 71
i254578|Ayala|David|Argentina|DM CM|179|16 68 70 53 60 68 64 63 75 73 -1 3 3 24|51 44 43 47 55 50 41 64 57 78 71 68 67 65
i267872|Allen|Noah|Greece|LB CB DM|179|17 68 78 40 59 64 66 66 79 63 -1 2 2 22|66 64 59 33 54 29 59 78 69 69 58 64 68 61
i262339|Luján|Gonzalo|Argentina|CB RB|186|19 68 62 34 56 59 67 76 66 74 1 3 2 25|65 66 21 45 22 25 43 77 78 58 60 66 69 73
i259298|Falcón|Maximiliano|Uruguay|CB|186|21 68 73 42 37 42 66 85 73 90 1 3 2 29|69 25 17 34 41 33 22 84 82 73 46 70 67 85
i260732|Fray|Ian|Jamaica|RB CB RM|179|23 66 74 41 54 63 64 69 72 75 1 2 2 24|60 58 20 38 40 42 50 73 70 77 54 60 67 60
i73888|Silvetti|Mateo|Argentina|RM LM AM RW|179|24 65 81 62 59 66 38 53 75 61 1 3 3 20|51 68 48 61 62 65 54 63 55 72 55 29 50 33
i269732|Ríos Novo|Rocco|Argentina|GK|189|27 63 18 59 60 64 24 62 18 25 1 2 1 24|10 10 14 11 6 7 10 34 31 25 17 9 11 19 62 59 64 62 60
i275253|Ruíz|David|Honduras|CM DM RB|179|12 62 68 49 58 65 60 57 69 66 1 3 2 22|40 54 31 39 55 50 38 49 53 63 62 60 64 59
i81554|Pintér|Dániel|United States|LW RM LM|179|14 59 67 53 52 61 26 37 69 46 -1 3 2 19|35 57 37 53 36 55 43 36 37 76 39 24 29 27
i278217|Morales|Santiago|United States|AM RM CM|179|18 58 64 46 55 60 35 49 66 44 1 3 2 19|39 37 46 55 37 50 49 46 52 70 60 28 39 47
i87930|Fricio Caicedo||Ecuador|CB|186|20 58 60 22 36 35 57 65 58 60 -1 3 2 18|59 25 22 37 21 15 22 65 70 49 29 55 59 59
i278495|Hall|Tyler|United States|CB DM|186|22 55 53 28 51 56 57 48 49 34 1 2 2 20|59 45 35 38 32 20 28 53 54 60 58 53 56 50
i276169|Boatwright|Israel|Dominican Republic|RB|179|25 55 70 22 34 61 52 50 71 56 1 3 2 21|39 44 31 39 20 20 25 45 46 65 29 52 60 55`,
LAF: `i167948|Lloris|Hugo|France|GK|189|1 75 52 75 69 73 51 76 52 31 -1 1 1 39|10 15 12 40 14 10 15 45 39 49 54 25 13 31 74 75 73 76 69
i228321|Sergi Palencia||Spain|RB RM LB CM|179|3 70 78 56 61 70 64 72 78 79 1 3 3 30|57 67 44 45 59 51 58 73 67 72 59 64 65 75
i240439|Porteous|Ryan|Scotland|CB|186|4 71 65 42 63 61 69 80 59 74 1 3 2 27|70 57 45 51 28 34 54 77 81 62 70 68 70 84
i222123|Long|Aaron|United States|CB|186|5 70 78 40 54 60 68 78 77 79 1 3 2 33|74 38 34 39 31 38 36 89 80 68 62 64 68 71
i221488|Hollingshead|Ryan|United States|LB RB CM|179|2 71 60 66 67 69 70 81 60 86 1 5 3 35|73 65 41 49 62 66 59 82 81 65 67 69 71 74
i240319|Tillman|Timothy|United States|CM AM LW LM|179|8 71 75 59 68 76 56 70 75 75 1 3 3 27|42 56 45 44 60 59 55 65 72 74 70 60 58 60
i208592|Delgado|Mark|United States|DM CM|179|6 74 67 58 71 70 69 70 71 88 1 2 3 31|55 67 49 48 54 57 59 68 62 75 77 75 74 69
i237245|Segura|Eddie|Colombia|CB RB LB CM|186|10 70 59 30 48 58 70 73 53 71 1 3 2 29|68 23 30 30 22 31 23 72 76 61 66 69 69 68
i200104|Son Heung Min||Korea Republic|ST LW AM LM|179|7 81 81 81 79 80 41 74 80 85 1 5 4 34|69 78 78 75 81 80 87 80 72 80 70 39 33 62
i259162|Sieb|Armindo|Germany|ST AM|179|11 71 79 70 56 74 27 66 80 67 1 4 3 23|59 47 43 61 68 72 48 75 70 82 50 24 18 53
i225951|Bouanga|Denis|Gabon|LW ST LM AM|179|9 79 85 81 71 81 38 79 83 83 1 4 4 31|71 72 69 74 74 83 76 88 81 85 68 38 25 67
i248216|Hasal|Thomas|Canada|GK|189|13 60 27 59 58 60 27 59 27 23 1 1 1 27|14 14 11 13 7 7 11 55 63 23 17 13 11 18 60 59 60 59 58
i272317|Martínez|David|Venezuela|RW RM AM ST|179|15 70 80 66 59 75 26 48 81 61 -1 3 4 20|40 59 44 63 68 71 47 54 47 81 52 21 29 33
i256024|Tafari|Nkosi|United States|CB|186|16 69 70 36 47 56 68 76 74 73 1 3 2 29|75 26 27 30 35 35 21 88 81 50 66 68 66 63
i244680|Choinière|Mathieu|Canada|CM LM DM LW|179|17 68 60 59 67 67 62 59 68 74 1 4 3 27|32 64 58 59 58 59 64 53 62 60 68 63 69 35
i257346|Cheberko|Yevgen|Ukraine|CB|186|19 67 72 32 60 65 66 64 70 48 -1 3 2 28|66 63 37 33 32 26 47 73 70 74 63 66 67 66
i211672|Boyd|Tyler|United States|RM LM RW LW|179|21 66 78 66 59 69 48 64 79 68 1 4 3 31|51 61 68 65 66 63 73 69 62 83 44 47 48 63
i237256|Ebobisse|Jeremy|United States|ST AM|179|23 66 71 63 61 66 34 70 70 74 -1 3 2 29|69 50 47 63 57 64 60 74 69 77 61 35 32 67
i251352|Shaffelburg|Jacob|Canada|RM LM LB RW|179|24 65 90 63 58 63 52 63 90 69 -1 2 3 26|46 63 42 49 60 61 60 69 60 80 54 47 56 62
i74939|Igor Jesus||Brazil|CM DM CB|179|27 65 74 44 62 69 65 64 76 49 1 3 2 23|56 46 52 52 36 42 54 73 68 70 67 65 65 69
i255772|Raposo|Ryan|Canada|RM LM LB RW|179|12 63 66 58 61 65 55 50 70 60 1 2 3 27|37 66 55 56 54 61 69 45 48 75 58 65 58 43
i78204|Nielsen|Kenny|United States|CB|186|14 59 64 25 41 37 59 62 63 51 1 1 2 24|53 29 30 38 24 18 27 63 69 50 42 58 59 59
i83342|Carter|Cabral|United States|GK|189|18 58 25 59 56 58 24 57 25 25 1 1 1 22|10 9 11 14 12 8 8 35 37 38 29 9 13 24 55 59 58 57 56
i77492|Terry|Jude|United States|DM CM|179|20 57 57 39 49 54 55 52 55 55 1 3 2 17|48 36 38 35 35 38 38 47 50 54 53 54 57 56`
};
