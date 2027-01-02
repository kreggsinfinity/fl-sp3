// Daily Video History Log & Topic Registry
const PODCAST_HISTORY = [
  {
    "episode": 1,
    "topic": "What If We Could Talk to Our Pets? 🐶🗣️",
    "date": "2026-10-15T15:36:34.182530",
    "duration_sec": 1579.15,
    "duration_min": 26.32,
    "video_file": "podcast_ep1_20261015_151254.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 2,
    "topic": "If Animals Wore Clothes: A Fashionable Fun Adventure! 🐘👕",
    "date": "2026-10-16T15:20:06.842218",
    "duration_sec": 1541.93,
    "duration_min": 25.7,
    "video_file": "podcast_ep2_20261016_145826.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 3,
    "topic": "If Toys Could Talk: A Secret Adventure in My Bedroom! 🦶👶",
    "date": "2026-10-17T14:13:57.340710",
    "duration_sec": 1542.26,
    "duration_min": 25.7,
    "video_file": "podcast_ep3_20261017_135113.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 4,
    "topic": "If Clouds Were Candy: A Sweet Sky Adventure! 🍰🍬",
    "date": "2026-10-18T14:26:48.438035",
    "duration_sec": 1468.17,
    "duration_min": 24.47,
    "video_file": "podcast_ep4_20261018_140628.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 5,
    "topic": "What If We Could Fly? Soaring Through Our Dreams!",
    "date": "2026-10-19T17:24:59.337784",
    "duration_sec": 1403.76,
    "duration_min": 23.4,
    "video_file": "podcast_ep5_20261019_170504.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 6,
    "topic": "What If We Had Superpowers for a Day? Awesome Abilities for Kids!",
    "date": "2026-10-20T15:38:08.156134",
    "duration_sec": 1489.49,
    "duration_min": 24.82,
    "video_file": "podcast_ep6_20261020_151722.mp4",
    "platform": "None"
  },
  {
    "episode": 7,
    "topic": "If Our Food Could Talk: A Silly Kitchen Adventure! 🍎🗣️",
    "date": "2026-10-21T01:52:51.822078",
    "duration_sec": 1434.24,
    "duration_min": 23.9,
    "video_file": "podcast_ep7_20261021_013937.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 8,
    "topic": "If Plants Could Giggle: A Whispering Garden Adventure! 🌱👲️",
    "date": "2026-10-21T15:50:39.490380",
    "duration_sec": 1424.9,
    "duration_min": 23.75,
    "video_file": "podcast_ep8_20261021_152930.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 9,
    "topic": "If Our Shadows Could Play Hide-and-Seek!",
    "date": "2026-10-22T15:53:59.964907",
    "duration_sec": 1553.38,
    "duration_min": 25.89,
    "video_file": "podcast_ep9_20261022_152830.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 10,
    "topic": "If Our Houses Could Talk: What Would They Say?",
    "date": "2026-10-23T15:44:27.964659",
    "duration_sec": 1552.06,
    "duration_min": 25.87,
    "video_file": "podcast_ep10_20261023_152129.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 11,
    "topic": "If Our Dreams Had a Secret Map: Exploring Fantastical Worlds!",
    "date": "2026-10-24T14:32:35.910508",
    "duration_sec": 1521.34,
    "duration_min": 25.36,
    "video_file": "podcast_ep11_20261024_140450.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 12,
    "topic": "If Our Crayons Could Draw Themselves! A Colorful Imagination Adventure!",
    "date": "2026-10-25T14:56:19.425841",
    "duration_sec": 1451.35,
    "duration_min": 24.19,
    "video_file": "podcast_ep12_20261025_142923.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 13,
    "topic": "If Our School Bus Could Explore Outer Space! 🚀✨",
    "date": "2026-10-26T17:21:20.211154",
    "duration_sec": 1519.41,
    "duration_min": 25.32,
    "video_file": "podcast_ep13_20261026_165221.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 14,
    "topic": "What If Your Backpack Could Pack Itself? 🡲🤟",
    "date": "2026-10-27T16:23:22.015026",
    "duration_sec": 1350.6,
    "duration_min": 22.51,
    "video_file": "podcast_ep14_20261027_155734.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 15,
    "topic": "If Our Socks Could Secretly Swap Places! A Laundry Day Mystery!",
    "date": "2026-10-28T17:05:53.142105",
    "duration_sec": 1382.57,
    "duration_min": 23.04,
    "video_file": "podcast_ep15_20261028_164544.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 16,
    "topic": "If Our Toys Could Explore the Deep Blue Sea! 🐟🥲",
    "date": "2026-10-29T17:23:15.435794",
    "duration_sec": 1442.23,
    "duration_min": 24.04,
    "video_file": "podcast_ep16_20261029_170204.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 17,
    "topic": "If Our Toes Could Talk: A Wiggle-Wormy Adventure!",
    "date": "2026-10-30T17:08:19.895495",
    "duration_sec": 1512.26,
    "duration_min": 25.2,
    "video_file": "podcast_ep17_20261030_164637.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 18,
    "topic": "If Our Puddles Were Portals: Splashing into New Worlds!",
    "date": "2026-10-31T16:08:49.894789",
    "duration_sec": 1355.9,
    "duration_min": 22.6,
    "video_file": "podcast_ep18_20261031_154939.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 19,
    "topic": "If Our Pencils Could Write Stories by Themselves! ✏️✨",
    "date": "2026-11-01T17:07:53.053994",
    "duration_sec": 1412.71,
    "duration_min": 23.55,
    "video_file": "podcast_ep19_20261101_165338.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 20,
    "topic": "If Your Teddy Bear Could Tell Jokes! A Giggle-rific Adventure!",
    "date": "2026-11-02T20:49:41.251889",
    "duration_sec": 1570.87,
    "duration_min": 26.18,
    "video_file": "podcast_ep20_20261102_202821.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 21,
    "topic": "If Our Dreams Were Flying Carpets! Zooming to Amazing Places!",
    "date": "2026-11-03T18:18:03.171684",
    "duration_sec": 1386.14,
    "duration_min": 23.1,
    "video_file": "podcast_ep21_20261103_175848.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 22,
    "topic": "If Our Bedtime Stories Could Come to Life!",
    "date": "2026-11-04T18:33:46.340691",
    "duration_sec": 1573.32,
    "duration_min": 26.22,
    "video_file": "podcast_ep22_20261104_181019.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 23,
    "topic": "If Our Fingers Could Paint the Sky: A Colorful Cosmic Adventure!",
    "date": "2026-11-05T18:32:51.805662",
    "duration_sec": 1518.29,
    "duration_min": 25.3,
    "video_file": "podcast_ep23_20261105_181055.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 24,
    "topic": "If Our Bikes Could Be Spaceships: Galactic Adventures Await!",
    "date": "2026-11-06T18:00:52.059046",
    "duration_sec": 1557.55,
    "duration_min": 25.96,
    "video_file": "podcast_ep24_20261106_173810.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 25,
    "topic": "If Our Houses Could Sing! A Melodious Neighborhood Adventure! 🏠🎶",
    "date": "2026-11-07T16:49:22.436988",
    "duration_sec": 1524.17,
    "duration_min": 25.4,
    "video_file": "podcast_ep25_20261107_163436.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 26,
    "topic": "If Our Backpacks Could Pack Snacks! A Delicious Discovery!",
    "date": "2026-11-08T17:07:54.663059",
    "duration_sec": 1560.93,
    "duration_min": 26.02,
    "video_file": "podcast_ep26_20261108_164535.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 27,
    "topic": "If Our Shadows Could Whisper Secrets! A Spooky Fun Adventure!",
    "date": "2026-11-09T21:17:04.333443",
    "duration_sec": 1467.98,
    "duration_min": 24.47,
    "video_file": "podcast_ep27_20261109_205609.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 28,
    "topic": "If Our School Supplies Could Explore the Jungle!",
    "date": "2026-11-10T18:27:21.478327",
    "duration_sec": 1506.5,
    "duration_min": 25.11,
    "video_file": "podcast_ep28_20261110_180511.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 29,
    "topic": "If Our Puddles Were Portals to Animal Kingdoms! Splash into New Adventures!",
    "date": "2026-11-11T18:17:37.453304",
    "duration_sec": 1520.45,
    "duration_min": 25.34,
    "video_file": "podcast_ep29_20261111_175857.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 30,
    "topic": "If Our Puddles Were Time Machines: A Splashy Trip to the Dinosaurs!",
    "date": "2026-11-12T18:51:27.608370",
    "duration_sec": 1446.26,
    "duration_min": 24.1,
    "video_file": "podcast_ep30_20261112_183018.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 31,
    "topic": "If Our Pet Rocks Could Roam: A Stone-Cold Adventure!",
    "date": "2026-11-13T18:15:49.629460",
    "duration_sec": 1462.7,
    "duration_min": 24.38,
    "video_file": "podcast_ep31_20261113_175735.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 32,
    "topic": "If Our Dreams Were Zookeepers! A Wild Adventure with Talking Animals!",
    "date": "2026-11-14T16:59:24.870473",
    "duration_sec": 1464.29,
    "duration_min": 24.4,
    "video_file": "podcast_ep32_20261114_164051.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 33,
    "topic": "If Our Crayons Could Giggle: A Colorful Conversation in the Art Box!",
    "date": "2026-11-15T17:37:43.505512",
    "duration_sec": 1434.48,
    "duration_min": 23.91,
    "video_file": "podcast_ep33_20261115_172028.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 34,
    "topic": "If Our Pencils Could Draw Planets: A Cosmic Sketching Adventure! 🌌✨",
    "date": "2026-11-16T20:51:55.260269",
    "duration_sec": 1521.48,
    "duration_min": 25.36,
    "video_file": "podcast_ep34_20261116_203752.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 35,
    "topic": "If Our Clouds Could Carry Us: A Sky-High Adventure!",
    "date": "2026-11-17T19:34:32.785985",
    "duration_sec": 1554.96,
    "duration_min": 25.92,
    "video_file": "podcast_ep35_20261117_191731.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 36,
    "topic": "If Our Bubbles Could Talk: A Fizzy, Funny Chat!",
    "date": "2026-11-18T19:33:04.872469",
    "duration_sec": 1499.73,
    "duration_min": 25.0,
    "video_file": "podcast_ep36_20261118_191638.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 37,
    "topic": "If Our Shoes Could Walk Themselves: A Sneaky Adventure!",
    "date": "2026-11-19T19:27:20.762222",
    "duration_sec": 1460.52,
    "duration_min": 24.34,
    "video_file": "podcast_ep37_20261119_190606.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 38,
    "topic": "If Our Toys Could Have a Sleepover Party! 🎁👰🌙",
    "date": "2026-11-20T19:05:28.791144",
    "duration_sec": 1582.94,
    "duration_min": 26.38,
    "video_file": "podcast_ep38_20261120_184330.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 39,
    "topic": "If Our Stuffed Animals Could Visit the Moon! A Lunar Playdate Adventure!",
    "date": "2026-11-21T18:03:41.775092",
    "duration_sec": 1547.81,
    "duration_min": 25.8,
    "video_file": "podcast_ep39_20261121_174303.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 40,
    "topic": "If Our Shadows Could Play Hide-and-Seek: A Game of Light and Dark!",
    "date": "2026-11-22T18:17:46.449326",
    "duration_sec": 1395.19,
    "duration_min": 23.25,
    "video_file": "podcast_ep40_20261122_175758.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 41,
    "topic": "If Our Trees Could Tell Secrets: A Whispering Forest Adventure!",
    "date": "2026-11-23T22:32:17.083869",
    "duration_sec": 1475.73,
    "duration_min": 24.6,
    "video_file": "podcast_ep41_20261123_221028.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 42,
    "topic": "If Our Food Could Talk: A Yummy Chat About Our Favorite Snacks!",
    "date": "2026-11-24T21:07:08.226126",
    "duration_sec": 1540.37,
    "duration_min": 25.67,
    "video_file": "podcast_ep42_20261124_204529.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 43,
    "topic": "If Our Crayons Could Dream of the Ocean! 🌊🖍️",
    "date": "2026-11-25T20:20:12.860493",
    "duration_sec": 1513.44,
    "duration_min": 25.22,
    "video_file": "podcast_ep43_20261125_200242.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 44,
    "topic": "If Our Crayons Could Draw the Weather! A Colorful Forecast Adventure!",
    "date": "2026-11-26T20:06:07.272509",
    "duration_sec": 1489.58,
    "duration_min": 24.83,
    "video_file": "podcast_ep44_20261126_194459.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 45,
    "topic": "If Our Crayons Could Build a Rainbow Castle! A Colorful Kingdom Adventure!",
    "date": "2026-11-27T19:54:03.653065",
    "duration_sec": 1452.43,
    "duration_min": 24.21,
    "video_file": "podcast_ep45_20261127_193455.mp4",
    "platform": "None"
  },
  {
    "episode": 46,
    "topic": "If Our Puddles Were Puddles of Paint: A Splashy Art Adventure!",
    "date": "2026-11-28T18:37:08.377120",
    "duration_sec": 1456.82,
    "duration_min": 24.28,
    "video_file": "podcast_ep46_20261128_182148.mp4",
    "platform": "None"
  },
  {
    "episode": 47,
    "topic": "If Our Backpacks Could Talk: What's Inside Your Awesome Day?",
    "date": "2026-11-29T19:07:15.941895",
    "duration_sec": 1590.07,
    "duration_min": 26.5,
    "video_file": "podcast_ep47_20261129_184857.mp4",
    "platform": "None"
  },
  {
    "episode": 48,
    "topic": "If Our Socks Could Explore the Deep Blue Sea! 🧦🌊",
    "date": "2026-11-30T23:44:38.284072",
    "duration_sec": 1403.69,
    "duration_min": 23.39,
    "video_file": "podcast_ep48_20261130_233138.mp4",
    "platform": "None"
  },
  {
    "episode": 49,
    "topic": "If Our Dreams Could Become Superpowers! Zooming into Awesome Abilities!",
    "date": "2026-12-02T08:22:23.110373",
    "duration_sec": 1547.62,
    "duration_min": 25.79,
    "video_file": "podcast_ep49_20261202_080951.mp4",
    "platform": "None"
  },
  {
    "episode": 50,
    "topic": "Why Do Cats Purr and Dogs Wag Tails?",
    "date": "2026-12-03T13:04:10.269638",
    "duration_sec": 1676.49,
    "duration_min": 27.94,
    "video_file": "podcast_ep50_20261203_124718.mp4",
    "platform": "None"
  },
  {
    "episode": 51,
    "topic": "If Our Toys Could Have a Picnic in the Clouds!",
    "date": "2026-12-04T19:34:17.727714",
    "duration_sec": 1498.1,
    "duration_min": 24.97,
    "video_file": "podcast_ep51_20261204_191958.mp4",
    "platform": "None"
  },
  {
    "episode": 52,
    "topic": "If Our Drawings Could Come to Life and Explore the City!",
    "date": "2026-12-05T19:11:33.495700",
    "duration_sec": 1384.44,
    "duration_min": 23.07,
    "video_file": "podcast_ep52_20261205_185158.mp4",
    "platform": "None"
  },
  {
    "episode": 53,
    "topic": "If Our Shoes Could Explore the Jungle! But Instead of Boots, They're Talking Animal Detectives!",
    "date": "2026-12-06T19:06:08.383934",
    "duration_sec": 1490.23,
    "duration_min": 24.84,
    "video_file": "podcast_ep53_20261206_184920.mp4",
    "platform": "None"
  },
  {
    "episode": 54,
    "topic": "If Our Bedtime Stories Could Fly! A Dreamy Adventure to the Stars!",
    "date": "2026-12-08T00:16:06.883694",
    "duration_sec": 1488.29,
    "duration_min": 24.8,
    "video_file": "podcast_ep54_20261207_235647.mp4",
    "platform": "None"
  },
  {
    "episode": 55,
    "topic": "If Our Bicycles Could Fly: A Zooming Adventure to the Moon!",
    "date": "2026-12-08T22:20:39.944558",
    "duration_sec": 1443.29,
    "duration_min": 24.05,
    "video_file": "podcast_ep55_20261208_220011.mp4",
    "platform": "None"
  },
  {
    "episode": 56,
    "topic": "If Our Teddy Bears Could Drive Race Cars! A Speedy Adventure!",
    "date": "2026-12-10T01:18:30.956302",
    "duration_sec": 1475.23,
    "duration_min": 24.59,
    "video_file": "podcast_ep56_20261210_010152.mp4",
    "platform": "None"
  },
  {
    "episode": 57,
    "topic": "If Our Teddy Bears Could Teach Us About Space! A Galactic Hug Adventure!",
    "date": "2026-12-11T04:05:16.898106",
    "duration_sec": 1477.7,
    "duration_min": 24.63,
    "video_file": "podcast_ep57_20261211_034309.mp4",
    "platform": "None"
  },
  {
    "episode": 58,
    "topic": "If Our Rainbows Had a Secret Snack Bar! A Colorful Conversation!",
    "date": "2026-12-12T03:51:10.136813",
    "duration_sec": 1573.61,
    "duration_min": 26.23,
    "video_file": "podcast_ep58_20261212_033624.mp4",
    "platform": "None"
  },
  {
    "episode": 59,
    "topic": "If Our Trees Could Grow Gummy Bears: A Sweet Adventure in the Forest!",
    "date": "2026-12-13T02:29:37.738901",
    "duration_sec": 1460.49,
    "duration_min": 24.34,
    "video_file": "podcast_ep59_20261213_020959.mp4",
    "platform": "None"
  },
  {
    "episode": 60,
    "topic": "If Our Houses Could Talk: A Neighborhood Adventure!",
    "date": "2026-12-14T02:26:41.355443",
    "duration_sec": 1402.39,
    "duration_min": 23.37,
    "video_file": "podcast_ep60_20261214_020638.mp4",
    "platform": "None"
  },
  {
    "episode": 61,
    "topic": "If Our Shadows Could Dance: A Giggle-Worthy Light Show Adventure!",
    "date": "2026-12-15T08:12:03.422731",
    "duration_sec": 1387.94,
    "duration_min": 23.13,
    "video_file": "podcast_ep61_20261215_075158.mp4",
    "platform": "None"
  },
  {
    "episode": 62,
    "topic": "If Our Feelings Could Wear Outfits! A Fashionable Chat About Emotions!",
    "date": "2026-12-16T05:08:03.838402",
    "duration_sec": 1671.91,
    "duration_min": 27.87,
    "video_file": "podcast_ep62_20261216_045001.mp4",
    "platform": "None"
  },
  {
    "episode": 63,
    "topic": "If Our School Bus Could Explore the Ocean Floor!",
    "date": "2026-12-16T20:16:03.050957",
    "duration_sec": 1423.08,
    "duration_min": 23.72,
    "video_file": "podcast_ep63_20261216_200014.mp4",
    "platform": "None"
  },
  {
    "episode": 64,
    "topic": "If Our Gardens Could Giggle: A Bug's Eye View Adventure!",
    "date": "2026-12-17T17:00:29.989779",
    "duration_sec": 1509.29,
    "duration_min": 25.15,
    "video_file": "podcast_ep64_20261217_164734.mp4",
    "platform": "None"
  },
  {
    "episode": 65,
    "topic": "If Our Crayons Could Sing a Song About Friendship!",
    "date": "2026-12-18T16:46:27.924138",
    "duration_sec": 1415.04,
    "duration_min": 23.58,
    "video_file": "podcast_ep65_20261218_162622.mp4",
    "platform": "None"
  },
  {
    "episode": 66,
    "topic": "If Our Pencils Could Write Amazing Stories: A Creative Adventure!",
    "date": "2026-12-19T15:53:38.962266",
    "duration_sec": 1606.97,
    "duration_min": 26.78,
    "video_file": "podcast_ep66_20261219_153245.mp4",
    "platform": "None"
  },
  {
    "episode": 67,
    "topic": "A Secret Trip to Outer Space",
    "date": "2026-12-20T16:07:59.651733",
    "duration_sec": 1668.5,
    "duration_min": 27.81,
    "video_file": "podcast_ep67_20261220_154533.mp4",
    "platform": "None"
  },
  {
    "episode": 68,
    "topic": "If Our Clouds Could Carry Us to Candy Land!",
    "date": "2026-12-21T20:06:33.844110",
    "duration_sec": 1482.82,
    "duration_min": 24.71,
    "video_file": "podcast_ep68_20261221_195337.mp4",
    "platform": "None"
  },
  {
    "episode": 69,
    "topic": "If Our Crayons Could Taste the Rainbow! A Flavorful Art Adventure!",
    "date": "2026-12-22T17:55:32.552024",
    "duration_sec": 1531.82,
    "duration_min": 25.53,
    "video_file": "podcast_ep69_20261222_173825.mp4",
    "platform": "None"
  },
  {
    "episode": 70,
    "topic": "If Our Puddles Held Tiny Islands: A Splashy Adventure to Miniature Worlds!",
    "date": "2026-12-23T17:43:22.314027",
    "duration_sec": 1399.49,
    "duration_min": 23.32,
    "video_file": "podcast_ep70_20261223_172914.mp4",
    "platform": "None"
  },
  {
    "episode": 71,
    "topic": "If Our Stuffed Animals Could Go to School! A Fuzzy First Day Adventure!",
    "date": "2026-12-24T17:45:02.911457",
    "duration_sec": 1542.24,
    "duration_min": 25.7,
    "video_file": "podcast_ep71_20261224_172358.mp4",
    "platform": "None"
  },
  {
    "episode": 72,
    "topic": "If Our Shadows Could Play Hide-and-Seek in Space!",
    "date": "2026-12-25T17:39:14.900600",
    "duration_sec": 1566.07,
    "duration_min": 26.1,
    "video_file": "podcast_ep72_20261225_171826.mp4",
    "platform": "None"
  },
  {
    "episode": 73,
    "topic": "If Our Kitchen Utensils Could Have a Dance Party!",
    "date": "2026-12-26T16:51:24.806767",
    "duration_sec": 1478.28,
    "duration_min": 24.64,
    "video_file": "podcast_ep73_20261226_163415.mp4",
    "platform": "None"
  },
  {
    "episode": 74,
    "topic": "If Our Dreams Could Become Delicious Desserts! A Sweet Imagination Adventure!",
    "date": "2026-12-27T17:20:46.979430",
    "duration_sec": 1678.01,
    "duration_min": 27.97,
    "video_file": "podcast_ep74_20261227_170304.mp4",
    "platform": "None"
  },
  {
    "episode": 75,
    "topic": "If Our Pockets Could Explore the World! Tiny Treasures & Big Adventures!",
    "date": "2026-12-28T21:16:24.381272",
    "duration_sec": 1409.78,
    "duration_min": 23.5,
    "video_file": "podcast_ep75_20261228_205842.mp4",
    "platform": "None"
  },
  {
    "episode": 76,
    "topic": "The Mystery of the Playground Treehouse",
    "date": "2026-12-29T18:29:39.846039",
    "duration_sec": 1505.73,
    "duration_min": 25.1,
    "video_file": "podcast_ep76_20261229_181326.mp4",
    "platform": "None"
  },
  {
    "episode": 77,
    "topic": "If Our Shadows Could Talk: Unlocking Secret Messages!",
    "date": "2026-12-30T18:14:51.788294",
    "duration_sec": 1631.62,
    "duration_min": 27.19,
    "video_file": "podcast_ep77_20261230_175256.mp4",
    "platform": "None"
  },
  {
    "episode": 78,
    "topic": "If Our Backpacks Could Carry Us to Secret Animal Habitats!",
    "date": "2026-12-31T18:22:34.138220",
    "duration_sec": 1618.46,
    "duration_min": 26.97,
    "video_file": "podcast_ep78_20261231_180029.mp4",
    "platform": "None"
  },
  {
    "episode": 79,
    "topic": "If Our Socks Could Talk! A Laundry Day Adventure to Sock City!",
    "date": "2027-01-01T18:47:05.562699",
    "duration_sec": 1707.41,
    "duration_min": 28.46,
    "video_file": "podcast_ep79_20270101_182408.mp4",
    "platform": "None"
  },
  {
    "episode": 80,
    "topic": "If Our Play-Doh Could Build a Secret Underwater City!",
    "date": "2027-01-02T17:18:10.520237",
    "duration_sec": 1406.4,
    "duration_min": 23.44,
    "video_file": "podcast_ep80_20270102_165950.mp4",
    "platform": "None"
  }
];
if (typeof module !== 'undefined' && module.exports) { module.exports = PODCAST_HISTORY; }
if (typeof window !== 'undefined') { window.PODCAST_HISTORY = PODCAST_HISTORY; }
