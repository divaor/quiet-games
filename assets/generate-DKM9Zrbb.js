import{t as e}from"./rng-yzqHPyYZ.js";const t=(e,t)=>e.split(t).map(e=>e.trim()).filter(Boolean);function n(e,n){let[r=``,i=``]=e.split(`|`).map(e=>e.trim()===`-`?``:e);return{cards:t(r,n),also:t(i,n)}}function r(e){return t(e,/\n\s*\n/).map(e=>{let[r,i,a,o,...s]=e.split(`
`).map(e=>e.trim()),[c,l,u,d,f,p]=r.split(`;`);if(!o||s.length||!/^!|^$/.test(p??`?`))throw Error(`The group "${r}" isn't four lines in the right form`);return{id:c,theme:l,level:Number(u),name:{en:d,es:f},words:{en:n(a,/,/),es:n(o,/,/)},icons:n(i,/ /),not:new Set(t(p.slice(1),/,/))}})}const i=[...r(`
pets;animals;1;Pets;Mascotas;!farm,babies,forest,reptiles,computers,magic,breeds
🐶 🐱 🐹 🐰 🦜 🐠 | 🐢 🐾 🐕 🐈 🐇 🦴
Cat, Dog, Hamster, Rabbit, Parrot, Goldfish, Canary, Guinea pig | Turtle, Puppy, Kitten, Black cat
Gato, Perro, Hámster, Conejo, Loro, Pez dorado, Canario, Cobaya | Tortuga, Cachorro, Gatito, Gato negro

farm;animals;1;Farm animals;Animales de granja;!pets,birds,babies,meat,chess
🐄 🐖 🐑 🐓 🐐 🐎 🦆 | 🐔 🐣 🐇
Cow, Pig, Sheep, Hen, Goat, Horse, Donkey, Duck, Goose, Rooster
Vaca, Cerdo, Oveja, Gallina, Cabra, Caballo, Burro, Pato, Ganso, Gallo | Conejo, La oca, Llamas

birds;animals;1;Birds;Aves;!farm,babies,fruit,magic,forest
🦅 🦉 🦜 🐧 🦢 🦩 🦚 🦆 | 🐓 🐔 🕊️ 🐣
Eagle, Owl, Sparrow, Pigeon, Swan, Penguin, Flamingo, Parrot, Canary, Crow, Seagull, Peacock, Falcon, Robin | Turkey, Chicken, Birdie, Rook, Swift
Águila, Búho, Gorrión, Paloma, Cisne, Pingüino, Loro, Canario, Cuervo, Gaviota, Halcón, Pavo real, Colibrí | Flamenco, Pollo, Fénix, La oca

fish;animals;1;Fish;Peces;!sealife,seafood
🐟 🐠 🐡 🦈
Tuna, Trout, Sardine, Cod, Goldfish, Shark, Eel, Anchovy, Herring, Swordfish, Carp | Salmon
Atún, Trucha, Sardina, Bacalao, Pez dorado, Tiburón, Anguila, Anchoa, Arenque, Pez espada, Merluza | Salmón, Carpa, Acuario, Emperador

sealife;animals;1;Sea creatures;Criaturas del mar;!fish,seafood,beach
🐙 🐬 🐳 🦀 🦑 🐡 🦞 🦐 | 🐠 🐟 🐚 🦈 🐢 🐧 🧜
Octopus, Dolphin, Whale, Jellyfish, Starfish, Seahorse, Crab, Squid, Seal, Coral, Sea urchin | Shark, Turtle, Lobster, Penguin, Mermaid, Kraken, Sponge
Pulpo, Delfín, Ballena, Cangrejo, Calamar, Foca, Coral, Erizo de mar, Manta raya, Orca | Medusa, Tiburón, Tortuga, Langosta, Pingüino, Acuario, Kraken, Erizo, Esponja

insects;animals;1;Insects;Insectos;!seafood
🐝 🐜 🦋 🐞 🦗 🦟
Bee, Ant, Butterfly, Ladybug, Mosquito, Cricket, Grasshopper, Beetle, Moth, Wasp, Dragonfly, Termite
Abeja, Hormiga, Mariposa, Mosquito, Grillo, Saltamontes, Escarabajo, Polilla, Avispa, Mosca, Libélula, Termita | Langosta

reptiles;animals;1;Reptiles;Reptiles;!pets,safari,sealife,dinosaurs
🐍 🐊 🦎 🐢 | 🦖 🦕
Snake, Crocodile, Lizard, Turtle, Iguana, Chameleon, Cobra, Gecko, Alligator, Viper | Python
Serpiente, Cocodrilo, Lagarto, Tortuga, Iguana, Camaleón, Cobra, Víbora, Boa, Caimán, Lagartija | Pitón, Python

safari;animals;1;On safari;De safari;!bigcats,reptiles
🦁 🐘 🦒 🦓 🦏 🐆 🦛 | 🐊 🦍 🐪
Lion, Elephant, Giraffe, Zebra, Rhino, Hippo, Hyena, Gorilla, Buffalo, Antelope, Cheetah | Leopard, Crocodile
León, Elefante, Jirafa, Cebra, Rinoceronte, Hipopótamo, Hiena, Gorila, Búfalo, Antílope, Guepardo | Leopardo, Cocodrilo

forest;animals;1;Forest animals;Animales del bosque;!pets,babies
🦊 🐻 🦌 🐺 🦔 🐿️ 🦉 🦝 🐗 | 🦇 🐇 🐰
Fox, Bear, Deer, Wolf, Hedgehog, Squirrel, Badger, Raccoon, Owl, Boar, Moose | Rabbit, Bat, Lynx, Reindeer, Wolverine, Sloth, Mouse
Zorro, Oso, Ciervo, Lobo, Erizo, Ardilla, Tejón, Mapache, Búho, Jabalí, Alce | Conejo, Murciélago, Lince, Reno, Jabalina, Ratón

bigcats;animals;2;Big cats;Grandes felinos;!safari,circus
🦁 🐯 🐆
Lion, Tiger, Leopard, Jaguar, Puma, Cheetah, Panther, Snow leopard | Black Panther
León, Tigre, Leopardo, Jaguar, Puma, Guepardo, Pantera, Leopardo de las nieves

babies;animals;1;Baby animals;Crías de animales;!pets,farm,birds,forest,meat
-
Puppy, Kitten, Calf, Lamb, Foal, Cub, Chick, Piglet, Duckling, Fawn, Tadpole
Cachorro, Gatito, Ternero, Cordero, Potro, Pollito, Lechón, Cervatillo, Renacuajo, Patito, Osezno

sounds;animals;1;Animal sounds;Sonidos de animales;!speaking
-
Bark, Meow, Moo, Roar, Quack, Oink, Buzz, Hiss, Howl, Neigh, Chirp, Purr
Ladrido, Maullido, Mugido, Rugido, Aullido, Relincho, Zumbido, Ronroneo, Balido, Graznido, Rebuzno, Gruñido

breeds;animals;2;Dog breeds;Razas de perro;!pets
-
Poodle, Beagle, Labrador, Dalmatian, Bulldog, Chihuahua, Husky, Pug, Greyhound, Collie, Dachshund | Boxer
Caniche, Beagle, Labrador, Dálmata, Bulldog, Chihuahua, Husky, Galgo, San Bernardo, Mastín, Pastor alemán | Bóxer, Salchicha

dinosaurs;animals;2;Dinosaurs;Dinosaurios;
🦖 🦕
T. rex, Triceratops, Stegosaurus, Velociraptor, Diplodocus, Allosaurus, Iguanodon, Spinosaurus
Tiranosaurio, Triceratops, Estegosaurio, Velociraptor, Diplodocus, Alosaurio, Iguanodonte, Espinosaurio

fruit;food;1;Fruit;Fruta;!birds,trees,icecream
🍎 🍌 🍇 🍓 🍒 🍉 🍍 🍑 🥝 🍐 🍋 🥭 | 🍊 🍈 🥥
Apple, Banana, Grape, Strawberry, Cherry, Watermelon, Pineapple, Peach, Kiwi, Pear, Mango, Plum, Orange, Lemon | Lime, Coconut, Date, Fruit salad
Manzana, Plátano, Uva, Fresa, Cereza, Sandía, Piña, Kiwi, Pera, Mango, Ciruela, Naranja, Limón, Melón, Frambuesa | Lima, Coco

veg;food;1;Vegetables;Verduras;!halloween,healthy,spices
🥕 🥦 🌽 🥔 🧅 🧄 🥬 🍆 🥒 | 🍅 🌶️ 🎃
Carrot, Broccoli, Cabbage, Potato, Onion, Spinach, Lettuce, Cauliflower, Zucchini, Eggplant, Celery, Cucumber, Leek | Pepper, Pumpkin
Zanahoria, Brócoli, Repollo, Cebolla, Espinaca, Lechuga, Coliflor, Calabacín, Berenjena, Apio, Pepino, Puerro, Alcachofa | Calabaza

drinks;food;1;Drinks;Bebidas;!colours,icecream,cocktails,elements4
☕ 🍵 🥛 🍺 🍷 🥤 🧃 🍸 | 🥂 🍹 🍾 🍶 💧
Coffee, Tea, Juice, Soda, Beer, Wine, Lemonade, Cider, Smoothie, Hot cocoa, Champagne | Milk, Water, Sake, Milkshake, Kefir, Buttermilk
Té, Cerveza, Vino, Limonada, Refresco, Sidra, Batido, Horchata, Infusión, Champán, Jugo | Café, Leche, Agua, Sake, Ron

dairy;food;1;Dairy;Lácteos;!cheeses,icecream,desserts
🥛 🧀 🧈 🍦 | 🍨
Milk, Cheese, Butter, Yogurt, Cream, Buttermilk, Kefir | Ice cream, Milkshake
Leche, Queso, Mantequilla, Yogur, Crema, Cuajada, Requesón, Kéfir | Helado

cheeses;food;2;Cheeses;Quesos;!dairy,italian
-
Brie, Cheddar, Gouda, Mozzarella, Parmesan, Feta, Camembert, Roquefort, Ricotta, Edam
Brie, Cheddar, Gouda, Mozzarella, Parmesano, Feta, Camembert, Roquefort, Manchego, Cabrales

fastfood;food;1;Fast food;Comida rápida;!italian,mexican,meat
🍔 🍟 🍕 🌭 🌮 🥤 🍗 🌯 | 🥪
Burger, Fries, Pizza, Hot dog, Nuggets, Taco, Kebab, Onion rings, Milkshake | Burrito, Nachos, Soda, Subway
Hamburguesa, Pizza, Hot dog, Nuggets, Taco, Kebab, Alitas, Sándwich | Burrito, Nachos, Refresco, Batido

breakfast;food;1;Breakfast;Desayuno;!bakery,desserts,dairy,fastfood,fruit
🥞 🥐 🍳 🥓 🥣 ☕ 🧇 🥯 | 🍞 🥛 🍵 🧃
Cereal, Pancakes, Omelette, Bacon, Oatmeal, Waffles, Granola, Toast, Jam, Fried egg | Coffee, Croissant, Muffin, Bagel, Juice, Tea, Milk, Smoothie, Sausage
Cereales, Tostada, Panqueques, Avena, Mermelada, Granola, Huevos revueltos, Churros | Café, Croissant, Magdalena, Jugo, Té, Leche, Pan dulce, Batido, Infusión

bakery;food;2;At the bakery;En la panadería;!breakfast,desserts,shops
🍞 🥖 🥐 🥨 🥯 | 🧁 🍩 🥧 🍰 🎂
Bread, Baguette, Croissant, Bagel, Bun, Pretzel, Brioche, Sourdough, Flour, Yeast, Dough | Oven, Muffin, Focaccia, Cake, Baker, Bake, Gingerbread
Pan, Croissant, Harina, Levadura, Brioche, Pan dulce, Rosquilla, Empanada, Baguette, Miga | Horno, Magdalena, Focaccia, Masa, Barra, Panadero, Corteza

desserts;food;1;Desserts;Postres;!candy,bakery,breakfast,dairy,icecream
🍰 🍦 🍩 🍪 🧁 🍮 🍨 🥧 | 🎂 🍫
Ice cream, Brownie, Cookie, Donut, Pudding, Cheesecake, Mousse, Pie, Meringue, Apple pie, Fruit salad | Cake, Tiramisu, Yogurt, Milkshake, Gingerbread, Mochi
Helado, Brownie, Galleta, Dónut, Flan, Natillas, Mousse, Tarta de queso, Arroz con leche, Ensalada de frutas | Tarta, Tiramisú, Merengue, Yogur, Turrón, Mochi, Pie

candy;food;1;Candy;Golosinas;!desserts,icecream,halloween
🍭 🍬 🍫
Lollipop, Chocolate, Gummy bears, Caramel, Toffee, Licorice, Fudge, Nougat, Bubble gum, Jelly beans, Candy cane | Marshmallow, Cotton candy, Mint
Piruleta, Caramelo, Chocolate, Gomita, Regaliz, Chicle, Bombón, Malvavisco, Toffee | Turrón, Palomitas, Dulce, Paleta, Chupete, Nube

spices;food;2;Herbs and spices;Especias y hierbas;!colours,icecream,veg
-
Cinnamon, Pepper, Basil, Oregano, Saffron, Ginger, Cumin, Paprika, Thyme, Parsley, Nutmeg, Rosemary, Mint, Curry
Canela, Pimienta, Albahaca, Orégano, Azafrán, Jengibre, Comino, Pimentón, Tomillo, Perejil, Romero, Menta, Laurel, Curry | Clavo

seafood;food;1;Seafood;Marisco;!sealife,fish,insects
🦀 🦞 🦐 🦪 🦑 🐙 | 🍤 🐟
Oyster, Crab, Mussel, Lobster, Shrimp, Clam, Squid, Scallop, Prawn
Ostra, Cangrejo, Mejillón, Langosta, Camarón, Almeja, Calamar, Vieira, Langostino, Pulpo | Navaja

meat;food;1;Meat;Carne;!farm,babies,bones,fastfood,breakfast
🥩 🍖 🍗 🥓 | 🍔 🌭
Beef, Pork, Chicken, Steak, Ham, Bacon, Sausage, Ribs, Veal, Meatball | Lamb, Turkey, Duck, Roast
Ternera, Pollo, Filete, Jamón, Tocino, Salchicha, Costillas, Chuleta, Chorizo, Albóndiga | Cerdo, Cordero, Pato, Conejo, Lomo

italian;food;1;Italian food;Comida italiana;!fastfood,cheeses,pasta
🍕 🍝
Pizza, Spaghetti, Lasagna, Risotto, Ravioli, Gnocchi, Pesto, Tiramisu, Focaccia, Minestrone | Meatball
Pizza, Espaguetis, Lasaña, Risotto, Raviolis, Ñoquis, Pesto, Tiramisú, Focaccia, Minestrone | Crema

mexican;food;2;Mexican food;Comida mexicana;!fastfood,southamerica
🌮 🌯
Taco, Burrito, Guacamole, Quesadilla, Enchilada, Nachos, Tamale, Fajita, Tortilla, Salsa
Taco, Burrito, Guacamole, Quesadilla, Enchilada, Nachos, Tamal, Fajita, Pozole, Totopos | Salsa, Tostada, Flauta, Pan dulce

japanese;food;2;Japanese food;Comida japonesa;!seafood
🍣 🍜 🍤 🍙 🍱 🍡 | 🍥 🍶 🍵
Sushi, Ramen, Tempura, Sashimi, Miso, Udon, Teriyaki, Wasabi, Mochi, Onigiri, Tofu | Sake
Sushi, Ramen, Tempura, Sashimi, Miso, Udon, Teriyaki, Wasabi, Mochi, Onigiri | Sake

nuts;food;2;Nuts;Frutos secos;!colours,trees,icecream
🥜 🌰
Almond, Walnut, Peanut, Cashew, Pistachio, Hazelnut, Pecan, Chestnut, Macadamia | Acorn
Almendra, Nuez, Anacardo, Pistacho, Avellana, Castaña, Piñón, Macadamia

kitchen;food;1;In the kitchen;En la cocina;!bakery,cooking,containers,furniture,bathroom,cleaning
🍳 🔪 🥄 🍴 🍽️ | 🥢 🧽
Frying pan, Oven, Fridge, Plate, Stove, Kettle, Toaster, Spoon, Fork, Whisk, Blender, Ladle, Dishwasher
Sartén, Horno, Nevera, Plato, Tetera, Tostadora, Cuchara, Tenedor, Batidora, Colador, Olla, Cuchillo, Delantal | Cocina

tastes;food;1;Tastes;Sabores;!traits,icecream
-
Sweet, Sour, Bitter, Salty, Spicy, Umami, Savory, Tangy
Dulce, Ácido, Amargo, Salado, Picante, Umami, Agridulce, Soso

cooking;food;1;Ways to cook;Formas de cocinar;!kitchen
- | 🍳
Boil, Fry, Bake, Grill, Roast, Steam, Simmer, Poach, Stew, Sauté | Toast
Hervir, Freír, Hornear, Asar, Guisar, Tostar, Saltear, Cocer, Gratinar, Escalfar

icecream;food;1;Ice cream flavors;Sabores de helado;!fruit,candy,nuts,spices,drinks,dairy,desserts
-
Vanilla, Chocolate, Strawberry, Pistachio, Mint, Coconut, Caramel, Coffee, Hazelnut, Cookie dough
Vainilla, Chocolate, Fresa, Pistacho, Menta, Coco, Limón, Turrón, Avellana, Stracciatella

pasta;food;2;Pasta;Pasta;!italian,japanese
🍝
Spaghetti, Penne, Macaroni, Fusilli, Ravioli, Linguine, Farfalle, Tagliatelle, Lasagna, Rigatoni | Bow tie
Espaguetis, Penne, Macarrones, Fusilli, Raviolis, Farfalle, Tallarines, Lasaña, Canelones, Fideos

cocktails;food;3;Cocktails;Cócteles;!drinks
🍸 🍹
Mojito, Martini, Margarita, Daiquiri, Cosmopolitan, Negroni, Piña colada, Bloody Mary, Mai Tai | Screwdriver
Mojito, Martini, Daiquiri, Cosmopolitan, Negroni, Piña colada, Bloody Mary, Mai Tai, Pisco sour | Margarita

trees;nature;1;Trees;Árboles;!fruit,nuts,christmas
🌳 🌲 🌴
Oak, Pine, Maple, Birch, Willow, Cedar, Elm, Poplar, Cypress, Redwood | Palm, Ash, Palm tree
Roble, Pino, Arce, Abedul, Sauce, Cedro, Olmo, Fresno, Álamo, Ciprés, Encina | Palmera, Laurel

flowers;nature;1;Flowers;Flores;!wedding,garden
🌹 🌻 🌷 🌸 🌼 🌺 | 💐
Rose, Tulip, Daisy, Sunflower, Lily, Orchid, Violet, Carnation, Daffodil, Poppy, Lavender, Jasmine | Iris
Rosa, Tulipán, Margarita, Girasol, Lirio, Orquídea, Violeta, Clavel, Amapola, Jazmín, Dalia, Geranio | Lavanda

treeparts;nature;2;Parts of a tree;Partes de un árbol;!garden,math,fruit,nuts
🍂 🍃 | 🌰
Root, Branch, Leaf, Trunk, Bark, Twig, Sap, Stump, Acorn | Crown, Wood
Raíz, Rama, Hoja, Tronco, Corteza, Savia, Brote, Fruto | Copa, Madera

weather;nature;1;Weather;El clima;!disasters,winter,time
☀️ 🌧️ ⛈️ 🌪️ ❄️ 🌈 🌬️ 🌫️ | ⛄ ☔ ☁️ 🌩️ 🌂 🌡️ 💧
Rain, Snow, Wind, Storm, Fog, Hail, Thunder, Lightning, Sunshine, Drizzle, Breeze, Cloud | Hurricane, Tornado, Frost, Blizzard, Umbrella, Shower
Lluvia, Nieve, Viento, Tormenta, Niebla, Granizo, Trueno, Relámpago, Nube, Llovizna, Brisa | Huracán, Tornado, Escarcha, Frío, Paraguas, Presión

disasters;nature;2;Natural disasters;Desastres naturales;!weather,winter,fire
🌋 🌪️ 🌊
Earthquake, Flood, Hurricane, Tornado, Tsunami, Avalanche, Drought, Eruption, Wildfire, Landslide | Volcano, Fire
Terremoto, Inundación, Huracán, Tornado, Tsunami, Avalancha, Sequía, Erupción, Incendio | Volcán

landforms;nature;1;Landscapes;Paisajes;!water,pirates,beach
🏔️ 🏜️ 🏝️ 🌋 | ⛰️ 🗻 🏞️
Mountain, Valley, Desert, Island, Canyon, Volcano, Cliff, Hill, Glacier, Peninsula, Swamp | Rock
Montaña, Valle, Desierto, Isla, Cañón, Volcán, Acantilado, Llanura, Colina, Glaciar, Península | Sierra

water;nature;1;Bodies of water;Masas de agua;!landforms,rivers,seas,garden,beach,elements4
- | 🌊
River, Lake, Ocean, Stream, Pond, Lagoon, Gulf, Bay, Waterfall, Canal
Río, Lago, Océano, Arroyo, Estanque, Laguna, Golfo, Bahía, Cascada, Canal

nightsky;nature;1;Night sky;Cielo nocturno;!space,planets,bedtime
🌙 ⭐ 🌌 ☄️ 🌠 🌕 | ✨ 🔭 🪐
Moon, Star, Comet, Galaxy, Meteor, Constellation, Milky Way, Eclipse, Aurora, North Star
Luna, Estrella, Galaxia, Estrella fugaz, Constelación, Vía Láctea, Eclipse, Aurora, Osa Mayor | Cometa

planets;nature;1;Planets;Planetas;!nightsky,space,elements4
-
Saturn, Uranus, Earth, Venus, Mars, Jupiter, Neptune, Mercury
Saturno, Urano, Tierra, Venus, Marte, Júpiter, Neptuno, Mercurio

space;nature;2;Space travel;Viajes espaciales;!nightsky,planets,physics,vehicles
🚀 🛰️ 👩‍🚀 🛸 | 🔭 🌌 🌕 👨‍🚀
Rocket, Astronaut, Satellite, Launch, Orbit, Capsule, Spacesuit, Shuttle, Countdown, Space station | Apollo, Artemis
Cohete, Astronauta, Satélite, Órbita, Cápsula, Traje espacial, Despegue, Cuenta regresiva, Nave, Lanzamiento | Cometa, Apolo

gems;nature;2;Gemstones;Piedras preciosas;!colours,code
💎 | 💍
Diamond, Ruby, Emerald, Sapphire, Topaz, Opal, Amethyst, Jade, Pearl, Garnet, Turquoise, Amber
Diamante, Rubí, Esmeralda, Zafiro, Topacio, Ópalo, Amatista, Jade, Perla, Turquesa, Ámbar

metals;nature;2;Metals;Metales;!elements,materials,olympics
-
Iron, Gold, Silver, Copper, Steel, Aluminum, Bronze, Tin, Lead, Zinc, Platinum, Titanium, Mercury | Nickel, Heavy metal
Hierro, Oro, Plata, Cobre, Acero, Aluminio, Bronce, Estaño, Plomo, Zinc, Níquel, Platino, Titanio, Mercurio

elements;nature;2;Chemical elements;Elementos químicos;!metals,elements4
- | ⚛️
Oxygen, Hydrogen, Carbon, Helium, Nitrogen, Neon, Sodium, Calcium, Sulfur, Iodine, Chlorine | Mercury
Oxígeno, Hidrógeno, Carbono, Helio, Nitrógeno, Neón, Sodio, Calcio, Azufre, Yodo, Cloro | Mercurio, Átomo

winter;nature;1;Winter;Invierno;!weather,disasters,clothes,accessories,christmas,wintersports,house,months
❄️ ⛄ 🧤 🧣 🎿 ⛸️ 🛷 | ⛷️ 🏂 🏔️ 🧥
Snow, Ice, Snowman, Scarf, Gloves, Frost, Icicle, Snowflake, Fireplace, Sled | Skiing, Coat, Blizzard, Sleigh, Igloo, Boots, Hot cocoa
Nieve, Hielo, Muñeco de nieve, Bufanda, Guantes, Escarcha, Copo, Trineo, Frío, Gorro | Esquí, Abrigo, Chimenea, Iglú, Botas, Manta, Glaciar

beach;nature;1;At the beach;En la playa;!sealife,seafood,landforms,water,watersports,bathroom,clothes,shoes,playground,trees,travel,boats
🏖️ 🐚 🌊 🏄 👙 🕶️ ⛱️ | 🦀 🌴 ☀️ 🏝️ 🏊 ⛵ 🏐 🍹 👣
Sand, Waves, Sunscreen, Seashell, Swimsuit, Sandcastle, Flip-flops, Lifeguard, Sunbathing, Beach ball | Towel, Umbrella, Bucket, Palm tree, Sunglasses, Surfing, Sunshine, Volleyball, Seagull
Arena, Olas, Sombrilla, Caracola, Traje de baño, Socorrista, Crema solar, Orilla, Tumbona | Toalla, Cubo, Chanclas, Palmera, Surf, Gafas, Gaviota, Esterilla

garden;nature;2;In the garden;En el jardín;!flowers,treeparts,water,tools,fire,cleaning,units,street
-
Rake, Hose, Lawn, Hedge, Seeds, Flowerbed, Wheelbarrow, Watering can, Greenhouse, Compost, Flowerpot | Shovel, Fountain, Spades
Rastrillo, Manguera, Césped, Seto, Semillas, Maceta, Carretilla, Regadera, Invernadero, Abono | Pala, Fuente

seas;nature;2;Oceans and seas;Océanos y mares;!water,rivers
- | 🌊
Atlantic, Pacific, Arctic, Caribbean, Baltic, Black Sea, Red Sea, Adriatic, Dead Sea
Atlántico, Pacífico, Ártico, Caribe, Báltico, Mar Negro, Mar Rojo, Adriático, Mar Muerto, Índico

rivers;nature;2;Rivers;Ríos;!water,seas,africa,egypt
-
Amazon, Nile, Danube, Thames, Rhine, Mississippi, Ganges, Seine, Volga, Yangtze
Amazonas, Nilo, Danubio, Támesis, Rin, Misisipi, Ganges, Sena, Volga, Ebro, Orinoco

elements4;nature;2;The four elements;Los cuatro elementos;!fire,planets,drinks,healthy
🔥 💧 🌍 🌬️
Fire, Water, Earth, Air | Wind
Fuego, Agua, Tierra, Aire
`),...r(`
body;body;1;Parts of the body;Partes del cuerpo;!face,organs,muscles,bones,gestures,units,toys,healthy
👂 🦵 🦶 ✋ 👃 | 💪 👄 👁️ 🧠 🦷 🦴 👣
Arm, Leg, Knee, Elbow, Shoulder, Ankle, Neck, Foot, Wrist, Hip, Back, Finger | Calf, Chest, Palm, Ribs, Tooth
Brazo, Pierna, Rodilla, Codo, Hombro, Tobillo, Cuello, Pie, Cadera, Pecho, Espalda, Dedo | Muñeca, Tronco, Nuez

face;body;1;Parts of the face;Partes de la cara;!body,organs,barber,dentist,bones,makeup
👂 👃 👄 👁️ | 🧔 👀
Nose, Mouth, Eyes, Cheek, Chin, Forehead, Eyebrow, Lips, Eyelash, Nostril | Ears, Beard, Mustache, Jaw
Nariz, Boca, Ojos, Mejilla, Barbilla, Frente, Ceja, Labios, Pestaña | Orejas, Barba, Bigote

organs;body;2;Organs;Órganos;!body,face,bones,muscles,love,punctuation
-
Heart, Brain, Lungs, Liver, Stomach, Kidney, Pancreas, Bladder, Intestine
Corazón, Cerebro, Pulmones, Hígado, Estómago, Riñón, Páncreas, Vejiga, Intestino

muscles;body;2;Muscles;Músculos;!body,organs,bones,gym,babies
-
Biceps, Triceps, Abs, Glutes, Quads, Hamstring, Pecs, Deltoid | Calf
Bíceps, Tríceps, Glúteos, Cuádriceps, Deltoides, Pectorales, Isquiotibial | Abdominales, Gemelos

bones;body;2;Bones;Huesos;!body,face,organs,muscles,meat,news,halloween,dentist
🦴 💀 | ☠️
Skull, Rib, Spine, Femur, Tibia, Pelvis, Collarbone, Jaw, Kneecap, Sternum | Tooth
Cráneo, Costilla, Fémur, Tibia, Pelvis, Clavícula, Mandíbula, Rótula, Esternón | Columna

senses;body;1;The five senses;Los cinco sentidos;!tastes,body,face,gestures,organs
👁️ 👂 👃 👅 ✋
Sight, Hearing, Smell, Taste, Touch
Vista, Oído, Olfato, Gusto, Tacto

emotions;body;1;Emotions;Emociones;!sins,love,traits
😀 😢 😡 😱 😍 😳 | 😲 😴 😭 🥰 ❤️ 🥳 😬
Joy, Anger, Fear, Sadness, Surprise, Disgust, Shame, Jealousy, Excitement, Guilt | Pride, Envy, Wrath
Alegría, Miedo, Tristeza, Sorpresa, Asco, Vergüenza, Celos, Culpa, Nostalgia, Euforia | Ira, Envidia, Orgullo, Terror

gestures;body;1;Gestures;Gestos;!body,emotions,moving
👍 👎 👌 👋 👏 🤝 🤞 | ✌️ 🙏 ✋ 💪
Thumbs up, Handshake, High five, Salute, Nod, Shrug, Wink, Fist bump, Bow | Wave, Kiss, Hug
Guiño, Aplauso, Reverencia, Apretón de manos, Pulgar arriba, Encoger los hombros, Señalar, Asentir | Saludo, Beso, Abrazo

doctor;body;1;At the hospital;En el hospital;!jobs,dentist,vehicles,buildings,healthy,traits,punctuation
🏥 🩺 💉 💊 🚑 🌡️ 🩹
Doctor, Nurse, Ambulance, Bandage, Surgery, Syringe, X-ray, Patient, Stretcher, Emergency room | Pills, Needle, Stitch, Pharmacy
Médico, Enfermera, Ambulancia, Venda, Cirugía, Jeringa, Radiografía, Paciente, Camilla, Quirófano | Aguja, Farmacia, Presión

dentist;body;2;At the dentist;En el dentista;!bathroom,tools,doctor,face,barber
🦷 🪥 😬
Tooth, Braces, Filling, Cavity, Floss, Toothpaste, Gums, Molar, Crown, Checkup | Drill, Toothbrush, Mouthguard, Root, Jaw
Diente, Muela, Empaste, Caries, Ortodoncia, Encías, Hilo dental, Implante, Colmillo | Cepillo, Esmalte

healthy;body;1;Healthy living;Vida sana;!gym,ballsports,watersports,wintersports,moving,drinks,veg,doctor,body,elements4,fruit,breakfast
🥗 🏃 🧘 | 💧 😴 🚴 🏋️ 🍎 🥦
Exercise, Sleep, Fresh air, Vitamins, Stretching, Rest, Balanced diet, Meditation, Walking | Yoga, Vegetables, Water
Ejercicio, Descanso, Aire fresco, Vitaminas, Meditación, Fibra, Dieta sana, Relajación | Caminar, Agua, Verduras, Yoga, Dormir

gym;body;2;At the gym;En el gimnasio;!healthy,muscles,ballsports,martial,boxing,school
🏋️ 💪 🚴 🤸 | 🏃 🧘 👟
Dumbbells, Treadmill, Bench press, Squats, Push-ups, Barbell, Sit-ups, Kettlebell, Pull-ups | Yoga, Locker room, Trainer, Plank
Pesas, Sentadillas, Flexiones, Mancuernas, Esterilla, Dominadas, Cardio, Cinta de correr | Yoga, Vestuario, Entrenador, Abdominales, Plancha, Lagartija, Remo, Fuerza, Peso

barber;home;1;At the barber's;En la barbería;!face,bathroom,sewing,school,makeup,pirates,office
💈 ✂️ 🪒 🧔 | 💇 🧴
Razor, Comb, Haircut, Shave, Clippers, Mustache, Beard, Sideburns, Aftershave | Scissors, Mirror, Shampoo, Dryer
Peine, Corte de pelo, Afeitado, Maquinilla, Bigote, Barba, Patillas, Navaja, Flequillo | Tijeras, Espejo, Champú, Rastrillo

makeup;home;2;Makeup;Maquillaje;!bathroom,art,barber
💄 💅 | 💋
Lipstick, Mascara, Blush, Eyeliner, Foundation, Concealer, Nail polish, Eye shadow, Lip gloss | Brush, Powder
Pintalabios, Rímel, Colorete, Delineador, Corrector, Esmalte, Polvo compacto, Brillo labial | Sombra, Base, Crema

furniture;home;1;Furniture;Muebles;!rooms,office,bedtime,kitchen,street
🛋️ 🛏️ 🪑 | 🚪
Chair, Table, Sofa, Bookcase, Wardrobe, Armchair, Stool, Dresser, Bed, Nightstand | Desk, Bench, Shelf, Crib, High chair
Silla, Mesa, Sofá, Estantería, Armario, Sillón, Taburete, Cómoda, Mecedora, Cama | Escritorio, Banco, Cuna, Pupitre, Butaca, Tumbona

bathroom;home;1;In the bathroom;En el baño;!kitchen,cleaning,beach,barber,makeup,dentist,fantasy
🛁 🚿 🧼 🚽 🧻 🪥 🧴 | 🪒
Shower, Bathtub, Sink, Toilet, Towel, Toothbrush, Shampoo, Toilet paper, Bath mat, Soap | Mirror, Sponge, Toothpaste, Razor
Ducha, Bañera, Lavabo, Inodoro, Toalla, Champú, Jabón, Bidé, Papel higiénico, Gel | Espejo, Esponja, Cepillo, Grifo, Baño, Regadera, Alcachofa, Crema

cleaning;home;1;Cleaning the house;Limpiar la casa;!bathroom,laundry,beach,garden,kitchen,containers,winter,accessories,cardgames
🧹 🧽 🧼 | 🧺 🧴
Broom, Mop, Vacuum, Bleach, Duster, Dustpan, Sponge, Rag, Polish | Bucket, Gloves, Detergent, Soap
Escoba, Mopa, Aspiradora, Lejía, Plumero, Recogedor, Trapo, Paño, Esponja | Cubo, Guantes, Detergente, Jabón, Cloro

laundry;home;2;Doing the laundry;Lavar la ropa;!cleaning,clothes,containers,golf
🧺 🧦 👕 | 🧼 👖
Washer, Dryer, Detergent, Hanger, Clothesline, Stain, Softener, Clothespin, Ironing | Basket, Iron
Lavadora, Secadora, Plancha, Detergente, Percha, Tendedero, Mancha, Suavizante, Pinza | Cesta, Jabón

rooms;home;1;Rooms of a house;Habitaciones;!house,furniture,homes,kitchen,bathroom
-
Kitchen, Bedroom, Bathroom, Living room, Attic, Garage, Basement, Hallway, Dining room, Nursery
Cocina, Dormitorio, Baño, Salón, Ático, Garaje, Sótano, Pasillo, Comedor, Despacho, Trastero

house;home;1;Parts of a house;Partes de una casa;!rooms,winter,christmas,theatre,fire,buildings,carparts
🚪 🏠 | 🪟 🧱
Door, Window, Roof, Chimney, Wall, Stairs, Ceiling, Porch, Doorbell, Floor | Balcony, Attic, Foundation
Puerta, Ventana, Tejado, Chimenea, Pared, Balcón, Techo, Porche, Suelo, Fachada | Escalera, Timbre, Ático

bedtime;home;1;Bedtime;Hora de dormir;!clothes,furniture,toys,time,nightsky,healthy,baby,books
🛏️ 😴 🌙 💤 | 🧸 ⏰ ⭐
Pillow, Blanket, Mattress, Dream, Lullaby, Sheets, Snore, Yawn, Nap, Alarm clock | Pajamas, Teddy bear, Bed, Bedroom, Sleeping bag
Almohada, Manta, Colchón, Sueño, Despertador, Sábanas, Ronquido, Bostezo, Siesta, Cuento | Pijama, Peluche, Nana, Cama, Alarma, Pantuflas, Saco de dormir

tools;home;1;Tools;Herramientas;!garden,fire,auction,dentist,kitchen,units
🔨 🔧 🔩 🪓 ⛏️ | 🧰 📏 ✂️
Hammer, Saw, Screwdriver, Wrench, Drill, Pliers, Tape measure, Chisel, Sandpaper | Axe, Ladder, Shovel, Rake, Paintbrush, Spades
Sierra, Taladro, Alicates, Tornillo, Cincel, Llave inglesa, Martillo, Tuerca, Clavo | Hacha, Pala, Escalera, Lima, Metro, Pinza

clothes;home;1;Clothes;Ropa;!shoes,accessories,sewing,bedtime,winter,beach,laundry
👕 👖 👗 🧥 👔 👚 | 🧦 🩳 👙
Shirt, Pants, Dress, Skirt, Jacket, Sweater, Shorts, Coat, Jeans, Blouse, Vest | Socks, Pajamas, Swimsuit, Tie, Stocking, Costume, Wardrobe, Tee
Camisa, Pantalón, Vestido, Falda, Sudadera, Suéter, Abrigo, Jeans, Camiseta, Blusa, Chaleco | Calcetines, Pijama, Traje de baño, Corbata

accessories;home;1;Accessories;Accesorios;!clothes,winter,beach,wedding,boxing,time,magic,street
👜 ⌚ 🕶️ 👒 🎩 | 🧣 🧤 💍 🧢 👔 👑
Belt, Watch, Necklace, Purse, Earrings, Bracelet, Umbrella, Sunglasses, Hat, Bow tie | Scarf, Gloves, Ring, Tie, Crown, Clutch, Party hat, Bow
Cinturón, Collar, Bolso, Pendientes, Pulsera, Reloj, Sombrero, Paraguas, Anillo, Broche | Bufanda, Guantes, Corbata, Gafas

shoes;home;1;Footwear;Calzado;!beach,clothes,camping,gym,accessories
👟 👠 👢 🥾 👡 | 🩰 🧦
Boots, Sneakers, Sandals, Heels, Slippers, Loafers, Clogs, Moccasins | Flip-flops, Socks
Botas, Sandalias, Tacones, Mocasines, Zuecos, Pantuflas, Alpargatas, Zapatillas | Chanclas, Botín, Tenis

sewing;home;2;Sewing;Costura;!barber,school,clothes,materials,accessories
🧵 🧶
Needle, Thread, Button, Fabric, Zipper, Thimble, Pattern, Stitch, Hem | Scissors, Yarn, Pin, Wool, Tape measure
Aguja, Hilo, Botón, Tela, Cremallera, Dedal, Patrón, Alfiler, Puntada, Dobladillo | Tijeras, Lana, Punto, Carrete, Parche

materials;home;1;Materials;Materiales;!metals,sewing,elements
-
Wood, Glass, Plastic, Paper, Cotton, Leather, Rubber, Concrete, Wool, Silk | Canvas
Madera, Vidrio, Plástico, Papel, Algodón, Cuero, Caucho, Hormigón, Seda, Lana | Goma

containers;home;2;Things that hold things;Recipientes;!laundry,cleaning,beach,kitchen,baby,shapes,boats,boxing,travel,school,accessories,garden,office
📦 🧺 | 🎒 👜 🧳 🛍️
Box, Jar, Bottle, Bag, Barrel, Crate, Carton, Basket, Bucket | Trunk, Glass
Caja, Frasco, Botella, Bolsa, Barril, Lata, Tarro, Cesta, Cubo | Canasta

baby;family;1;A new baby;Un bebé en casa;!bedtime,toys,family,babies
👶 🍼 🧸 | 🤱
Diaper, Crib, Stroller, Pacifier, Baby bottle, Bib, Rattle, High chair, Baby monitor, Nanny | Lullaby, Teddy bear, Nursery
Pañal, Cuna, Chupete, Biberón, Babero, Sonajero, Silla alta, Nana, Vigilabebés | Cochecito, Peluche, Papilla, Gatear, Balbucear

family;family;1;Family;Familia;!baby,royalty,muscles
👵 👴 👪 | 👶 👩 👨 👧 👦
Mother, Father, Sister, Brother, Cousin, Uncle, Aunt, Grandfather, Niece, Nephew
Madre, Padre, Hermana, Primo, Tío, Abuelo, Sobrina, Abuela, Cuñado, Nieto | Gemelos, Padrino

jobs;family;1;Jobs;Oficios;!doctor,school,detective,justice,kitchen,shops,fire,cinema,news,space
👩‍🍳 👩‍🚒 👩‍🌾 👩‍🔧 👮 | 👩‍🏫 👩‍⚖️ 👩‍🚀 👷 👨‍🚀 👩‍🎨 🕵️
Plumber, Baker, Carpenter, Engineer, Electrician, Architect, Mechanic, Firefighter, Accountant, Farmer | Teacher, Lawyer, Nurse, Judge, Doctor, Nanny, Lifeguard, Magician, Playwright, Author, Boss
Albañil, Panadero, Carpintero, Ingeniera, Electricista, Arquitecta, Mecánico, Bombero, Peluquero, Agricultor | Profesor, Abogado, Enfermera, Juez, Médico, Portero, Cajero, Peón, Socorrista, Labrador, Dramaturgo, Subastador

birthday;family;1;Birthday party;Cumpleaños;!christmas,desserts,wedding,bakery,winter,halloween
🎂 🎁 🎈 🎉 🥳 | 🍰 🍾 🧁
Candles, Balloons, Gifts, Party, Piñata, Invitation, Make a wish, Confetti, Party hat | Cake, Guests, Surprise
Velas, Globos, Fiesta, Piñata, Pedir un deseo, Confeti, Soplar, Un año más, Regalos | Tarta, Invitados, Invitación, Vela, Sorpresa

christmas;family;1;Christmas;Navidad;!birthday,winter,candy,fantasy,trees,house
🎄 🎅 🎁 🦌 🤶 | 🔔 ⛄ ❄️ ⭐ 🕯️ 🛷 🧦
Santa Claus, Reindeer, Carol, Ornament, Stocking, Mistletoe, Tinsel, Nativity, Sleigh, Gingerbread | Elf, Gifts, Snowman, Candy cane, Snow
Papá Noel, Reno, Villancico, Belén, Muérdago, Guirnalda, Nochebuena, Reyes Magos, Turrón | Duende, Regalos, Trineo, Muñeco de nieve, Diciembre

halloween;family;1;Halloween;Halloween;!monsters,fantasy,veg,candy,theatre,amusement,bones,insects,birthday
🎃 👻 🦇 🕷️ 🕸️ 🧛 | 🧙 💀 🧟 🍬 🧹 ☠️
Pumpkin, Witch, Costume, Bat, Skeleton, Spider, Trick or treat, Cauldron, Cobweb, Black cat | Ghost, Vampire, Mask, Haunted house, Mummy, Broom
Calabaza, Bruja, Disfraz, Murciélago, Esqueleto, Araña, Truco o trato, Caldero, Telaraña, Gato negro | Fantasma, Vampiro, Máscara, Momia, Escoba, Octubre, Terror, Miedo

wedding;family;1;Wedding;Boda;!love,birthday,accessories,cooking,breakfast,flowers,boxing,phone
💍 👰 🤵 💒 💐 | 🥂 🎂 ❤️ 🍾 ⛪ 🍰
Bride, Groom, Vows, Veil, Bouquet, Honeymoon, Best man, Altar, Bridesmaid | Ring, Cake, Toast, Church, Champagne
Velo, Ramo, Luna de miel, Padrino, Altar, Brindis, Votos, Banquete, Marcha nupcial | Novia, Novio, Anillo, Tarta, Iglesia, Vestido

love;family;1;Love;Amor;!wedding,organs,emotions,gods-r,gestures,filmgenres,months
❤️ 💌 💋 💘 💑 | 🌹 😍 💍 🥰 👄
Kiss, Hug, Valentine, Date, Romance, Sweetheart, Crush, Love letter, Soulmate | Heart, Cupid, Lust, Rose, Hearts, Aphrodite
Beso, Abrazo, Cita, Romance, Pareja, San Valentín, Enamorado, Flechazo, Media naranja | Corazón, Cupido, Novio, Novia

magic;fun;2;Magic show;Espectáculo de magia;!fantasy,heroes,pets,circus,tabletop,birds,accessories,halloween
🎩 🐇 🃏 | 🔮 ✨ 🕊️
Wand, Top hat, Rabbit, Trick, Magician, Illusion, Abracadabra, Disappear, Trapdoor | Cards, Cape, Dove
Varita, Sombrero de copa, Conejo, Truco, Ilusión, Abracadabra, Desaparecer, Trampilla | Mago, Cartas, Capa, Paloma

circus;fun;1;At the circus;En el circo;!cinema,magic,camping,shapes,amusement,safari,jobs,bigcats
🎪 🤡 🤹 | 🎟️ 🍿 🐘 🤸 🎈
Clown, Acrobat, Juggler, Trapeze, Ringmaster, Tightrope, Lion tamer, Stilts, Unicycle | Tent, Popcorn, Balloons
Payaso, Acróbata, Malabarista, Domador, Equilibrista, Trapecista, Cuerda floja, Zancos | Carpa, Trapecio, Palomitas, Pista, Bufón

amusement;fun;1;Amusement park;Parque de atracciones;!circus,cinema,halloween,playground,travel,vehicles,candy
🎡 🎢 🎠 | 🎟️ 🍭 🎈
Roller coaster, Ferris wheel, Carousel, Bumper cars, Cotton candy, Haunted house, Drop tower, Log ride | Ticket, Balloons
Montaña rusa, Noria, Carrusel, Autos de choque, Casa del terror, Tren fantasma, Caída libre | Entrada, Tobogán, Algodón

playground;fun;1;At the playground;En el parque infantil;!amusement,beach,toys,dances
-
Swing, Slide, Seesaw, Sandbox, Monkey bars, Hopscotch, Hide and seek, Jungle gym | Treehouse
Columpio, Tobogán, Balancín, Arenero, Rayuela, Escondite, Saltar la cuerda, Pasamanos | Recreo

cinema;fun;1;At the movies;En el cine;!theatre,photo,circus,amusement,computers,phone,travel,filmgenres,jobs,punctuation
🎬 🍿 🎥 🎟️ | 📽️ 🎭 🎞️ 🥤
Popcorn, Director, Trailer, Sequel, Premiere, Credits, Box office, Subtitles, Special effects | Screen, Ticket, Actor, Script, Camera
Palomitas, Director, Tráiler, Secuela, Estreno, Créditos, Taquilla, Subtítulos, Doblaje | Pantalla, Entrada, Actor, Actriz, Guion, Cámara

filmgenres;fun;2;Film genres;Géneros de cine;!love,cinema,theatre,books,musicgenres
-
Comedy, Drama, Horror, Western, Thriller, Musical, Action, Documentary, Science fiction, Animation | Romance, Fantasy
Comedia, Drama, Terror, Suspense, Musical, Documental, Acción, Animación, Ciencia ficción, Del Oeste | Romance, Fantasía

theatre;fun;2;At the theater;En el teatro;!cinema,house,gym,halloween,filmgenres,gestures,makeup,books,punctuation,buildings,circus,magic
🎭 | 🎟️ 👏
Stage, Curtain, Rehearsal, Spotlight, Audience, Applause, Understudy, Playwright, Intermission | Actor, Costume, Mask, Script, Balcony, Makeup, Opera
Escenario, Telón, Público, Ensayo, Foco, Butaca, Entreacto, Tragedia, Dramaturgo | Actor, Actriz, Vestuario, Guion, Máscara, Aplauso, Ópera

instruments;fun;1;Musical instruments;Instrumentos musicales;!phone
🎸 🎹 🎻 🎺 🥁 🎷 | 🪕 🔔 🎤
Guitar, Piano, Violin, Trumpet, Drums, Flute, Saxophone, Harp, Cello, Clarinet, Trombone, Banjo | Triangle, Keyboard
Guitarra, Piano, Violín, Trompeta, Tambor, Flauta, Saxofón, Arpa, Clarinete, Trombón, Acordeón | Triángulo, Batería, Teclado

musicgenres;fun;1;Music styles;Estilos de música;!dances,filmgenres,olympics
- | 🎤
Jazz, Rock, Blues, Reggae, Opera, Hip-hop, Country, Folk, Punk, Soul, Techno, Heavy metal | Disco, Classical, Pop
Jazz, Rock, Blues, Reggae, Ópera, Hip hop, Country, Punk, Soul, Pop, Reguetón, Heavy metal | Disco, Clásica, Tecno, Swing

dances;fun;1;Dances;Bailes;!musicgenres,playground,golf,martial,moving
💃 🩰 🕺
Waltz, Tango, Salsa, Ballet, Samba, Flamenco, Rumba, Foxtrot, Polka, Cha-cha | Swing, Capoeira, Tap
Vals, Tango, Salsa, Ballet, Samba, Rumba, Bachata, Cumbia, Claqué, Polca, Flamenco | Merengue, Capoeira, Pista

art;fun;1;Art class;Clase de arte;!school,makeup,photo,painters,office,colours
🎨 🖌️ 🖼️ 🖍️ | ✏️ ✂️
Canvas, Palette, Easel, Paint, Sculpture, Sketch, Watercolor, Paintbrush, Still life | Portrait, Pencil, Frame, Brush
Lienzo, Paleta, Pincel, Caballete, Escultura, Boceto, Acuarela, Óleo, Bodegón | Retrato, Lápiz, Marco, Pintura, Plastilina, Cincel

photo;fun;2;Photography;Fotografía;!cinema,art,heroes,phone
📷 📸 | 🎞️ 🖼️
Camera, Lens, Tripod, Zoom, Focus, Shutter, Exposure, Darkroom, Flash | Portrait, Selfie, Filter, Film, Album
Cámara, Trípode, Zoom, Enfoque, Carrete, Negativo, Obturador, Objetivo, Flash | Retrato, Selfi, Filtro, Lente, Álbum

books;fun;1;Books;Libros;!school,news,filmgenres,theatre,bedtime,buildings,treeparts,detective
📚 📖 🔖 | 📕 👓
Novel, Chapter, Author, Page, Plot, Bookmark, Poem, Paperback, Preface, Library | Cover, Dictionary, Editor, Spine, Sequel, Bookcase, Literature
Novela, Capítulo, Autor, Página, Trama, Poema, Prólogo, Tapa dura, Lomo | Portada, Diccionario, Editorial, Biblioteca, Cuento, Librería, Literatura

toys;fun;1;Toys;Juguetes;!baby,bedtime,tabletop,body,playground,nightsky,vehicles
🧸 🪀 🪁 🤖 | 🧩 🚂 🎈
Doll, Yo-yo, Kite, Building blocks, Spinning top, Marbles, Toy car, Train set, Rocking horse, Teddy bear | Robot, Puzzle, Rattle, Beach ball
Muñeca, Yoyó, Bloques, Trompo, Canicas, Trenecito, Plastilina, Peluche, Cometa | Robot, Puzle, Cochecito, Sonajero

tabletop;fun;1;Tabletop games;Juegos de mesa;!cardgames,toys,chess,magic,detective
♟️ 🎲 🃏 🧩
Chess, Checkers, Monopoly, Scrabble, Dominoes, Backgammon, Bingo, Uno, Risk | Clue, Poker
Ajedrez, Damas, Monopoly, Scrabble, Dominó, Backgammon, Bingo, Parchís, La oca, Risk | Uno, Póker

cardgames;fun;2;Card games;Juegos de cartas;!tabletop,cleaning,buildings,organs,landforms,street
🃏
Poker, Blackjack, Rummy, Solitaire, Hearts, Spades, Baccarat, Crazy eights, Go fish, Canasta | Bridge, Uno
Póker, Blackjack, Solitario, Rummy, Baccarat, Brisca, Canasta, Chinchón, Siete y media | Escoba, Uno, Bridge, Truco

chess;fun;2;Chess pieces;Piezas de ajedrez;!farm,royalty,medieval,tabletop,buildings,fairytales,cardgames
-
King, Queen, Rook, Bishop, Knight, Pawn
Rey, Reina, Torre, Alfil, Caballo, Peón

camping;fun;1;Camping;De acampada;!candy,school,circus,pirates,travel,shoes,homes,fire,tools
⛺ 🔦 🧭 🎒 | 🔥 🥾 🗺️ 🏕️ 🌲
Tent, Campfire, Sleeping bag, Flashlight, Hiking trail, Canteen, Bug spray, Marshmallow | Backpack, Compass, Map, Lantern
Hoguera, Saco de dormir, Linterna, Cantimplora, Sendero, Mosquitera, Senderismo, Tienda de campaña | Mochila, Brújula, Mapa, Navaja

travel;fun;1;Going on a trip;De viaje;!camping,vehicles,buildings,money,cinema,pirates,containers,amusement,photo
🧳 🗺️ 🏨 📸 | ✈️ 🎫 🧭 🎒 🗽 🏖️ 🌍
Passport, Suitcase, Souvenir, Airport, Postcard, Tourist, Guidebook, Boarding pass, Jet lag | Hotel, Map, Ticket, Cruise ship, Honeymoon
Pasaporte, Maleta, Recuerdo, Aeropuerto, Postal, Turista, Equipaje, Visado, Embarque | Hotel, Mapa, Billete, Guía, Crucero, Despegue

ballsports;sport;1;Ball sports;Deportes de pelota;!soccer,tennis,golf,watersports,healthy,gym,insects
⚽ 🏀 🏈 ⚾ 🎾 🏐 🏉 | 🏓 🎳 ⛳ 🎱
Soccer, Basketball, Baseball, Tennis, Volleyball, Rugby, Golf, Handball, Softball | Cricket, Water polo, Bat, Beach ball
Fútbol, Baloncesto, Béisbol, Tenis, Voleibol, Rugby, Golf, Balonmano, Pádel | Waterpolo

wintersports;sport;2;Winter sports;Deportes de invierno;!winter,watersports,healthy,moving,olympics
⛷️ 🏂 ⛸️ 🏒 🥌 | 🎿 🛷
Skiing, Snowboarding, Ice skating, Ice hockey, Bobsled, Curling, Luge, Biathlon, Ski jumping
Esquí, Snowboard, Patinaje, Hockey sobre hielo, Bobsleigh, Curling, Luge, Biatlón | Pista

watersports;sport;1;Water sports;Deportes acuáticos;!beach,boats,ballsports,wintersports,healthy,moving
🏄 🏊 🚣 🤿 | ⛵ 🤽
Surfing, Swimming, Rowing, Diving, Sailing, Kayaking, Water polo, Windsurfing, Snorkeling, Water skiing
Surf, Natación, Remo, Buceo, Vela, Kayak, Waterpolo, Windsurf, Esquí acuático

boxing;sport;2;Boxing;Boxeo;!soccer,martial,accessories,winter,wedding,gym,phone,pirates,containers,tennis
🥊
Uppercut, Knockout, Sparring, Jab, Hook, Punching bag, Boxer, Heavyweight, Mouthguard | Referee, Gloves, Ring
Gancho, Nocaut, Directo, Cuadrilátero, Púgil, Peso pesado, Asalto, Cuenta de diez | Árbitro, Guantes, Ring, Saco, Campana, Cinturón

martial;sport;2;Martial arts;Artes marciales;!boxing,gym,dances,olympics
🥋
Judo, Karate, Taekwondo, Aikido, Kung fu, Jiu-jitsu, Kendo, Sumo, Muay Thai | Capoeira, Belt
Judo, Karate, Taekwondo, Aikido, Kung fu, Jiu-jitsu, Kendo, Sumo, Muay thai | Capoeira, Cinturón

soccer;sport;1;On the soccer field;En el campo de fútbol;!ballsports,boxing,pirates,buildings,tennis
⚽ 🥅
Penalty kick, Offside, Goalkeeper, Red card, Striker, Corner kick, World Cup, Free kick, Shin guards | Goal, Referee, Stadium, Dribble
Gol, Penalti, Córner, Fuera de juego, Portero, Tarjeta roja, Delantero, Banderín, Falta | Árbitro, Estadio, Capitán, Arquero, Remate, Césped, Tarjeta, Titular

golf;sport;3;Golf;Golf;!ballsports,tennis,dances,laundry
⛳ 🏌️
Birdie, Eagle, Fairway, Bogey, Caddie, Putter, Hole in one, Tee, Bunker, Iron, Green | Swing
Hoyo, Green, Caddie, Birdie, Putter, Búnker, Bogey, Hándicap, Swing | Palo, Césped, Hierro, Banderín

tennis;sport;2;Tennis;Tenis;!ballsports,soccer,golf,boxing,justice,detective
🎾
Racket, Serve, Deuce, Backhand, Volley, Lob, Match point, Tiebreak, Grand Slam, Forehand | Net, Court, Ace, Set
Raqueta, Saque, Revés, Volea, Dejada, Punto de set, Ventaja, Grand Slam | Red, Pista, Set, Punto

olympics;sport;2;Olympic Games;Juegos Olímpicos;!musicgenres,ballsports,watersports,wintersports,martial,gym
🏅 🥇 🏃 | 🔥 🏆 🏹
Torch, Medal, Podium, Javelin, Marathon, High jump, Relay race, Hurdles, Discus, Pole vault | Gold, Silver, Bronze, Sprint
Antorcha, Medalla, Podio, Jabalina, Maratón, Salto de altura, Relevos, Vallas, Pértiga | Lanzamiento, Martillo

europe;places;1;Countries in Europe;Países de Europa;
-
France, Spain, Italy, Germany, Portugal, Greece, Norway, Poland, Ireland, Sweden, Austria, Belgium
Francia, España, Italia, Alemania, Portugal, Grecia, Noruega, Polonia, Irlanda, Suecia, Austria, Bélgica

asia;places;1;Countries in Asia;Países de Asia;
-
China, Japan, India, Thailand, Vietnam, Nepal, South Korea, Mongolia, Indonesia, Malaysia, Sri Lanka
China, Japón, India, Tailandia, Vietnam, Nepal, Corea del Sur, Mongolia, Indonesia, Malasia

africa;places;2;Countries in Africa;Países de África;!egypt,rivers
-
Egypt, Kenya, Morocco, Nigeria, Ghana, Tunisia, Ethiopia, Senegal, Angola, Namibia
Egipto, Kenia, Marruecos, Nigeria, Ghana, Túnez, Etiopía, Senegal, Angola, Namibia

southamerica;places;1;Countries in South America;Países de Sudamérica;!mexican,veg,spices
-
Brazil, Argentina, Chile, Peru, Colombia, Ecuador, Bolivia, Uruguay, Paraguay, Venezuela
Brasil, Argentina, Chile, Perú, Colombia, Ecuador, Bolivia, Uruguay, Paraguay, Venezuela

capitals;places;2;Capital cities;Capitales del mundo;!uscities
-
Paris, Rome, Madrid, London, Berlin, Tokyo, Lisbon, Cairo, Vienna, Ottawa, Athens, Dublin
París, Roma, Madrid, Londres, Berlín, Tokio, Lisboa, El Cairo, Viena, Ottawa, Atenas, Bogotá

uscities;places;2;Cities in the US;Ciudades de EE. UU.;!capitals,usstates
- | 🗽
Chicago, Boston, Miami, Seattle, Dallas, Denver, Houston, Las Vegas, Detroit, New Orleans | Phoenix, New York, Buffalo
Chicago, Boston, Miami, Seattle, Dallas, Denver, Houston, Las Vegas, Detroit, Los Ángeles | Nueva York, Fresno, Fénix

usstates;places;2;US states;Estados de EE. UU.;!uscities
-
Texas, Florida, Alaska, Hawaii, Nevada, Ohio, California, Utah, Oregon, Kansas | Mississippi
Texas, Florida, Alaska, Hawái, Nevada, Ohio, California, Utah, Oregón, Kansas | Misisipi

landmarks;places;2;Famous landmarks;Monumentos famosos;!egypt,buildings,medieval
🗽 🗼 🗿
Eiffel Tower, Big Ben, Colosseum, Taj Mahal, Machu Picchu, Stonehenge, Acropolis, Great Wall, Golden Gate, Petra
Torre Eiffel, Big Ben, Coliseo, Taj Mahal, Machu Picchu, Stonehenge, Acrópolis, Gran Muralla, Golden Gate, Alhambra

buildings;places;1;Buildings;Edificios;!homes,books,travel,soccer,money,school,medieval,theatre,doctor,house,landmarks,shops,royalty,cardgames,chess
🏥 🏦 🏨 ⛪ 🏛️ | 🏫 🏠 🏰 🏢 🏪 💒
School, Hospital, Church, Museum, Hotel, Skyscraper, Factory, Town hall, Library, Fire station | Bank, Theater, Stadium
Escuela, Hospital, Iglesia, Museo, Hotel, Rascacielos, Ayuntamiento, Fábrica, Biblioteca | Banco, Teatro, Estadio, Castillo

homes;places;1;Kinds of homes;Tipos de vivienda;!buildings,camping,circus,royalty,medieval,rooms
🏠 | ⛺ 🏰 🏡
Apartment, Cabin, Cottage, Mansion, Igloo, Houseboat, Villa, Bungalow, Treehouse, Farmhouse | Castle, Palace, Tent, Hut, Trailer
Cabaña, Mansión, Iglú, Chalé, Villa, Choza, Casa rural, Apartamento, Dúplex | Castillo, Palacio, Piso

street;places;1;On the street;En la calle;!garden,furniture,vehicles,cardgames,house,accessories
🚦 🚏 🛑 | 🚗 🚧 🚕
Sidewalk, Traffic light, Crosswalk, Streetlight, Mailbox, Curb, Stop sign, Manhole, Billboard | Bench, Fountain, Taxi, Hydrant
Acera, Semáforo, Paso de cebra, Farola, Buzón, Bordillo, Alcantarilla, Rotonda, Papelera, Quiosco | Fuente, Banco, Manzana

shops;places;1;Shops;Tiendas;!bakery,buildings,jobs
🏪 🛒 🛍️
Pharmacy, Florist, Bookstore, Supermarket, Shoe store, Pet shop, Toy store, Butcher shop, Grocery store | Bakery
Carnicería, Farmacia, Floristería, Librería, Supermercado, Joyería, Ferretería, Zapatería, Frutería, Pescadería | Panadería, Quiosco

vehicles;places;1;Ways to get around;Medios de transporte;!boats,space,doctor,fire,toys,travel,street,carparts,units,amusement
🚗 🚌 🚲 🚂 ✈️ 🚁 🛵 🚕 | 🚢 🚚 🚑 🚒 🚀 ⛵ 🚤 🛶 🚴
Car, Bus, Bicycle, Train, Airplane, Helicopter, Motorcycle, Truck, Taxi, Subway, Streetcar | Ambulance, Boat, Ferry, Trailer, Unicycle, Tesla
Coche, Autobús, Bicicleta, Tren, Avión, Helicóptero, Moto, Camión, Taxi, Tranvía, Metro | Ambulancia, Barco, Ferry, Tráiler, Tesla

boats;places;2;Boats and ships;Barcos;!vehicles,watersports,pirates,containers
⛵ 🚤 🛶 🚢 ⛴️ | ⚓ 🚣
Canoe, Yacht, Ferry, Kayak, Submarine, Sailboat, Raft, Cruise ship, Gondola, Tugboat | Houseboat, Anchor
Canoa, Yate, Ferry, Submarino, Velero, Balsa, Crucero, Góndola, Lancha, Buque | Kayak, Galeón, Velas, Nave

carparts;places;2;Parts of a car;Partes del coche;!vehicles,treeparts,emotions
-
Engine, Brake, Steering wheel, Windshield, Headlight, Bumper, Seat belt, Clutch, Exhaust pipe | Trunk, Wheel, Battery
Motor, Freno, Volante, Parabrisas, Parachoques, Maletero, Embrague, Radiador, Retrovisor, Capó | Rueda, Faro, Cinturón, Puerta, Rin

school;learn;1;At school;En el colegio;!office,art,subjects,books,jobs,camping,barber,sewing,buildings,containers,math,grammar,gym,playground
🎒 ✏️ 📚 📐 🏫 | 📏 ✂️ 🖍️ 👩‍🏫 📖
Pencil, Notebook, Eraser, Blackboard, Homework, Classroom, Chalk, Recess, Exam, Teacher | Ruler, Backpack
Cuaderno, Goma, Pizarra, Deberes, Recreo, Examen, Aula, Tiza, Pupitre, Profesor | Lápiz, Regla, Mochila, Director, Hoja, Papel, Corrector, Redacción, Falta, Chuleta, Plastilina

subjects;learn;1;School subjects;Asignaturas;!school,physics,math,languages,art,musicgenres
-
History, Biology, Geography, Chemistry, Physics, Music, Literature, Philosophy, Economics | Math, Art, Drama
Matemáticas, Historia, Biología, Geografía, Química, Física, Música, Filosofía, Literatura

physics;learn;2;Physics;Física;!beach,space,bakery,subjects,units
🧲 ⚛️
Force, Mass, Energy, Speed, Gravity, Friction, Atom, Pressure, Acceleration, Magnetism | Waves
Fuerza, Energía, Velocidad, Gravedad, Fricción, Átomo, Presión, Inercia, Aceleración | Masa, Onda, Peso

math;learn;2;Math;Matemáticas;!shapes,subjects,school,treeparts
🧮
Addition, Fraction, Equation, Geometry, Algebra, Percentage, Decimal, Division, Square root | Root
Suma, Fracción, Ecuación, Geometría, Álgebra, Porcentaje, Decimal, Resta, División | Raíz, Negativo, Primo

shapes;learn;1;Shapes;Formas;!math,circus,beach,cleaning,egypt,containers,instruments,nightsky,gems
- | 📐
Circle, Square, Triangle, Rectangle, Oval, Pentagon, Hexagon, Cube, Sphere, Cylinder | Star, Diamond, Cone, Pyramid, Kite
Círculo, Cuadrado, Triángulo, Rectángulo, Óvalo, Pentágono, Hexágono, Rombo, Esfera, Cilindro | Cubo, Estrella, Cono, Pirámide, Cuadrilátero

units;learn;2;Units of measurement;Unidades de medida;!garden,currencies,body,vehicles,tools,physics,zodiac,time
-
Meter, Liter, Inch, Mile, Gram, Ounce, Gallon, Acre, Kilogram | Foot, Yard, Pound
Litro, Pulgada, Milla, Gramo, Hectárea, Onza, Galón, Yarda, Kilómetro | Metro, Pie, Libra, Newton

currencies;learn;2;Currencies;Monedas del mundo;!money,units,zodiac,dentist
💵 💶 💷 💴
Dollar, Euro, Yen, Peso, Franc, Rupee, Krona, Ruble, Dinar | Pound
Dólar, Euro, Yen, Peso, Franco, Rupia, Rublo, Dinar | Libra, Corona, Real, Escudo

money;learn;1;At the bank;En el banco;!currencies,travel,buildings,auction,books
💰 💳 🏦 💵 | 💶 💷 💴
Cash, Credit card, Loan, Savings, ATM, Mortgage, Account, Piggy bank, Interest rate | Wallet, Coin, Branch, Purse
Efectivo, Préstamo, Ahorros, Cajero, Hipoteca, Cheque, Cuenta, Caja fuerte, Tarjeta | Moneda, Cartera, Billete, Créditos, Plata, Lana, Caja, Bolsa

auction;learn;2;Auction;Subasta;!tools,justice,watersports,money,shops
-
Bid, Lot, Price, Antiques, Collector, Highest offer, Sold, Going once | Gavel, Paddle
Puja, Lote, Precio, Antigüedades, Subastador, Vendido, Remate, Mejor oferta | Martillo, Mazo

justice;learn;2;In court;En el juzgado;!jobs,detective,tennis,grammar,auction
⚖️ 👩‍⚖️ | 🏛️
Judge, Jury, Lawyer, Trial, Verdict, Oath, Defendant, Appeal, Gavel | Witness, Evidence, Sentence, Court, Hearing
Juez, Jurado, Abogado, Juicio, Veredicto, Tribunal, Acusado, Fiscal, Apelación | Testigo, Prueba, Sentencia

detective;learn;1;Detective story;Novela policiaca;!justice,tabletop,tennis,computers,phone,jobs,family
🔍 🕵️ 👣 | 🚨 🔦 👮
Suspect, Alibi, Fingerprint, Motive, Magnifying glass, Footprint, Handcuffs, Crime scene, Clue | Witness, Evidence, Flashlight
Sospechoso, Coartada, Huella, Lupa, Crimen, Enigma, Interrogatorio, Culpable, Pista | Testigo, Prueba, Móvil, Asalto

office;learn;1;At the office;En la oficina;!school,furniture,computers,phone,art,barber,months
📎 📁 💼 📌 🖨️ | 📅 💻
Stapler, Folder, Meeting, Paper clip, Boss, Coworker, Deadline, Photocopier, Cubicle | Printer, Desk, Calendar, Email, Paper
Grapadora, Carpeta, Reunión, Jefe, Agenda, Fotocopiadora, Nómina, Archivador, Clip | Impresora, Escritorio, Correo, Despacho, Papelera, Papel, Corrector, Patrón

computers;learn;1;Computers;Informática;!office,cinema,phone,pets,detective,code,fileformats
💻 🖱️ ⌨️ 🖥️ 💾 | 🖨️ 🤖
Keyboard, Mouse, Laptop, Wi-Fi, Software, Webcam, Password, Browser, Hard drive | Printer, Screen, Email, Bookmark
Teclado, Ratón, Portátil, Wifi, Programa, Contraseña, Navegador, Disco duro, Antivirus | Impresora, Pantalla, Correo, Papelera, Nube, Pestaña, Zoom

phone;learn;1;On your phone;En el teléfono;!computers,photo,cinema,instruments,office,wedding,boxing,detective
📱 🔋 📶 📞 | 📸 🔔 ☎️
Text message, Battery, Charger, Ringtone, Emoji, Voicemail, Missed call, Contacts, App | Screen, Selfie, Camera, Chat, Flashlight
Llamada, Mensaje, Cargador, Emoji, Contactos, Cobertura, Aplicación, Contestador | Batería, Tono, Pantalla, Selfi, Cámara

fileformats;learn;2;File formats;Formatos de archivo;!computers,code
-
PDF, JPG, MP3, ZIP, GIF, PNG, MP4, TXT, CSV, DOC | HTML
PDF, JPG, MP3, ZIP, GIF, PNG, MP4, TXT, CSV, DOC | HTML

code;learn;3;Programming languages;Lenguajes de programación;!computers,gems,fileformats,languages
-
Python, Java, Swift, JavaScript, Rust, Kotlin, Perl, PHP, Scala, Fortran | Ruby, Go, HTML
Python, Java, Swift, JavaScript, Rust, Kotlin, Perl, PHP, Scala, Fortran | Ruby, HTML

punctuation;learn;2;Punctuation marks;Signos de puntuación;!grammar,organs,months,cinema,theatre,doctor
❓ ❗
Comma, Period, Question mark, Hyphen, Apostrophe, Dash, Ellipsis, Semicolon | Colon
Punto, Dos puntos, Comillas, Paréntesis, Exclamación, Punto y coma, Apóstrofo, Asterisco | Coma, Guion

grammar;learn;2;Grammar;Gramática;!punctuation,justice,school,news
-
Noun, Verb, Adjective, Adverb, Pronoun, Preposition, Conjunction, Tense, Plural | Article, Sentence
Sustantivo, Verbo, Adjetivo, Adverbio, Pronombre, Preposición, Conjunción, Participio, Plural | Artículo, Oración

languages;learn;1;Languages;Idiomas;!subjects
-
English, Spanish, French, German, Italian, Arabic, Portuguese, Russian, Japanese, Hindi, Greek | Polish
Inglés, Español, Francés, Alemán, Italiano, Árabe, Portugués, Ruso, Japonés, Hindi, Griego

news;learn;2;In the news;En las noticias;!books,grammar,bones,jobs,weather,punctuation
📰 🎤 | 📺 📻
Headline, Reporter, Interview, Front page, Newspaper, Press release, Breaking news, Anchor | Editor, Article, Column
Titular, Reportero, Entrevista, Periódico, Redacción, Exclusiva, Rueda de prensa, Reportaje | Portada, Artículo, Columna, Editorial

time;learn;1;Units of time;Unidades de tiempo;!months,days,office,accessories,bedtime,units,small,weather
⏰ ⌛ 📅 🕰️ | ⌚ ⏱️
Second, Hour, Day, Week, Month, Year, Decade, Century, Millennium | Minute, Date, Period
Segundo, Minuto, Hora, Día, Semana, Mes, Año, Década, Siglo, Milenio

days;learn;1;Days of the week;Días de la semana;!months,time,planets
-
Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday
Lunes, Martes, Miércoles, Jueves, Viernes, Sábado, Domingo

months;learn;1;Months;Meses;!days,time,moving,winter,office
-
January, February, April, June, July, August, September, October, November, December | March, May
Enero, Febrero, Marzo, Abril, Mayo, Junio, Julio, Agosto, Septiembre, Octubre, Noviembre, Diciembre

colours;learn;1;Colors;Colores;!spices,gems,nuts,art,drinks,icecream
- | 🌈
Red, Blue, Green, Yellow, Purple, Pink, Brown, Gray, Black, White, Orange | Violet, Rose, Lavender, Peach, Plum, Gold, Silver, Bronze, Copper, Salmon, Turquoise, Cherry, Lime, Lemon, Coral, Cream
Rojo, Azul, Verde, Amarillo, Morado, Marrón, Gris, Negro, Blanco, Naranja, Rosa | Violeta, Lavanda, Oro, Plata, Cobre, Bronce, Salmón, Turquesa, Cereza, Lima, Ciruela, Coral

directions;learn;1;Directions;Direcciones;
🧭 ⬆️ ➡️ | ⬇️ ⬅️
North, South, East, West, Left, Right, Up, Down | Back
Norte, Sur, Este, Oeste, Izquierda, Derecha, Arriba, Abajo

zodiac;stories;2;Zodiac signs;Signos del zodiaco;!units,currencies
♈ ♉ ♊ ♋ ♌ ♍ ♎ ♏ | ⚖️
Aries, Taurus, Gemini, Leo, Virgo, Libra, Scorpio, Capricorn, Aquarius, Pisces
Aries, Tauro, Géminis, Leo, Virgo, Libra, Escorpio, Capricornio, Acuario, Piscis

gods-r;stories;3;Roman gods;Dioses romanos;!gods-g,love,nightsky
-
Jupiter, Mars, Venus, Neptune, Mercury, Minerva, Juno, Vulcan, Bacchus, Diana | Cupid, Saturn, Apollo, Pluto
Júpiter, Marte, Venus, Neptuno, Mercurio, Minerva, Juno, Vulcano, Baco, Diana | Cupido, Saturno, Apolo, Plutón

gods-g;stories;2;Greek gods;Dioses griegos;!gods-r
-
Zeus, Athena, Apollo, Poseidon, Hades, Ares, Hermes, Hera, Aphrodite, Artemis | Uranus
Zeus, Atenea, Apolo, Poseidón, Hades, Ares, Hermes, Hera, Afrodita, Artemisa | Urano

fantasy;stories;1;Fantasy creatures;Criaturas fantásticas;!monsters,halloween,magic,bathroom,small,fire,christmas,fairytales
🐉 🦄 🧚 🧜 🧝 | 🧙 🧞 👹 🧛 🐲
Dragon, Unicorn, Fairy, Mermaid, Troll, Goblin, Griffin, Centaur, Ogre | Elf, Phoenix, Giant, Wizard, Sphinx
Dragón, Unicornio, Hada, Trol, Elfo, Fénix, Centauro, Ogro, Duende | Sirena, Grifo, Gigante, Mago, Medusa, Enano

monsters;stories;1;Movie monsters;Monstruos de cine;!halloween,fantasy,egypt,heroes
🧛 🧟 👻 👹 | 🦖 👽 🐉
Werewolf, Zombie, Frankenstein, Dracula, King Kong, Godzilla, Kraken, Bigfoot | Vampire, Mummy, Ghost, T. rex, Velociraptor
Hombre lobo, Zombi, Frankenstein, Drácula, King Kong, Godzilla, Kraken, Yeti | Vampiro, Momia, Fantasma

fairytales;stories;1;Storybook characters;Personajes de cuento;!royalty,fantasy,heroes
- | 🏰
Cinderella, Snow White, Pinocchio, Rapunzel, Aladdin, Peter Pan, Goldilocks, Puss in Boots, Big Bad Wolf, Tom Thumb | Witch
Cenicienta, Blancanieves, Pinocho, Rapunzel, Aladino, Peter Pan, Ricitos de Oro, Caperucita, Pulgarcito, Patito Feo | Garfio, Bruja, Aurora

royalty;stories;1;Royalty;Realeza;!chess,medieval,homes,fairytales,treeparts,buildings,family,dentist
👑 🤴 👸 | 🏰 💎
Prince, Princess, Crown, Throne, Duke, Scepter, Duchess, Emperor, Coronation | King, Queen, Palace
Príncipe, Princesa, Corona, Trono, Duque, Cetro, Duquesa, Emperador, Coronación | Rey, Reina, Palacio, Faraón, Cleopatra, Anillo

medieval;stories;2;Medieval times;La Edad Media;!royalty,chess,homes,buildings,landmarks,pirates
🏰 ⚔️ 🛡️ 🏹 | 👑 🐎 🐉
Castle, Sword, Shield, Armor, Moat, Drawbridge, Jester, Catapult, Lance, Joust | Knight, Tower, Dungeon, Dragon, Bow
Castillo, Espada, Escudo, Armadura, Foso, Bufón, Catapulta, Lanza, Mazmorra, Arquero | Torre, Caballero, Dragón, Casco, Banderín

pirates;stories;1;Pirates;Piratas;!boats,boxing,medieval,landforms,soccer,camping,travel,barber,drinks
☠️ 🦜 ⚓ 🗺️ | 🏝️ ⚔️ 💰 💀 🧭
Treasure, Eye patch, Cannon, Anchor, Plank, Cutlass, Peg leg, Captain, Jolly Roger | Parrot, Hook, Island, Gold, Skull
Tesoro, Parche, Garfio, Ancla, Tablón, Sable, Pata de palo, Botín, Capitán | Loro, Isla, Galeón, Cañón, Ron

egypt;stories;2;Ancient Egypt;Antiguo Egipto;!africa,shapes,monsters,rivers,landmarks,royalty
-
Pyramid, Pharaoh, Mummy, Sphinx, Nile, Cleopatra, Papyrus, Hieroglyph, Sarcophagus, Tutankhamun | Cairo
Pirámide, Faraón, Momia, Esfinge, Nilo, Cleopatra, Papiro, Jeroglífico, Sarcófago | Escarabajo

heroes;stories;1;Superheroes;Superhéroes;!photo,magic,fairytales,monsters
🦸 | 🦇
Batman, Superman, Spider-Man, Wonder Woman, Iron Man, Hulk, Aquaman, Black Panther, Wolverine | Thor, Flash, Robin
Batman, Superman, Spider-Man, Wonder Woman, Iron Man, Hulk, Aquaman, Black Panther, Capitán América | Thor, Flash, Zorro

composers;stories;2;Composers;Compositores;
-
Mozart, Beethoven, Bach, Chopin, Vivaldi, Verdi, Wagner, Tchaikovsky, Handel, Brahms
Mozart, Beethoven, Bach, Chopin, Vivaldi, Verdi, Wagner, Chaikovski, Händel, Brahms

painters;stories;2;Painters;Pintores;!scientists,art
-
Picasso, Van Gogh, Monet, Dalí, Rembrandt, Frida Kahlo, Goya, Matisse, Klimt, Vermeer | Da Vinci
Picasso, Van Gogh, Monet, Dalí, Rembrandt, Frida Kahlo, Goya, Velázquez, Klimt, Vermeer | Da Vinci

scientists;stories;2;Scientists;Científicos;!painters,physics
-
Einstein, Newton, Darwin, Marie Curie, Galileo, Tesla, Hawking, Pasteur, Copernicus, Kepler | Da Vinci
Einstein, Newton, Darwin, Marie Curie, Galileo, Tesla, Hawking, Pasteur, Copérnico, Kepler | Da Vinci

writers;stories;2;Writers;Escritores;
-
Shakespeare, Cervantes, Dickens, Tolstoy, Kafka, Hemingway, Jane Austen, Mark Twain, Orwell, Borges | Author
Shakespeare, Cervantes, Dickens, Tolstói, Kafka, Hemingway, Lorca, Neruda, Orwell, Borges | Autor

sins;stories;3;Seven deadly sins;Pecados capitales;!emotions,traits
-
Pride, Envy, Greed, Lust, Gluttony, Sloth, Wrath
Soberbia, Envidia, Avaricia, Lujuria, Gula, Pereza, Ira

fire;learn;1;Firefighters;Bomberos;!garden,tools,house,vehicles,disasters,camping,fantasy,jobs,elements4
🚒 🔥 🧯 👩‍🚒 | 🚨 🪓 🚑
Siren, Fire truck, Smoke, Hydrant, Rescue, Fire alarm, Flames, Fire station | Hose, Ladder, Helmet, Axe
Humo, Rescate, Alarma, Llamas, Extintor, Casco, Incendio | Manguera, Sirena, Escalera, Hacha

traits;words;1;Personality;Personalidad;!tastes,doctor,emotions,sins
-
Kind, Shy, Brave, Honest, Lazy, Generous, Stubborn, Curious, Cheerful, Selfish, Loyal | Patient
Amable, Tímido, Valiente, Honesto, Generoso, Terco, Curioso, Alegre, Egoísta, Leal | Paciente, Perezoso, Franco, Solitario, Pacífico

moving;words;1;Ways to move;Formas de moverse;!healthy,months,dances,watersports,playground,gestures
🏃 🚶 | 👣
Walk, Run, Jump, Crawl, Hop, Climb, Sprint, Tiptoe, Stroll, Gallop | Swim, Dance, March, Skip, Dash
Correr, Saltar, Gatear, Trepar, Marchar, Trotar, Pasear, Galopar, Caminar | Nadar, Bailar

speaking;words;2;Ways to speak;Formas de hablar;!sounds
🗣️ | 👄
Whisper, Shout, Mumble, Yell, Chat, Mutter, Gossip, Announce, Murmur
Susurrar, Gritar, Murmurar, Charlar, Chismorrear, Anunciar, Musitar, Balbucear, Conversar

big;words;1;Very big;Muy grande;!small,safari,sealife,dinosaurs
🐘 🐋
Huge, Enormous, Massive, Gigantic, Vast, Colossal, Immense, Jumbo | Giant
Enorme, Inmenso, Colosal, Gigantesco, Descomunal, Monumental, Grandioso | Gigante

small;words;2;Very small;Muy pequeño;!big,time,insects
🐜
Tiny, Mini, Little, Petite, Microscopic, Teeny, Miniature | Minute, Atom
Diminuto, Mini, Minúsculo, Microscópico, Chiquitito, Pequeño, Ínfimo | Enano
`)],a=new Map(i.map(e=>[e.id,e]));for(let e of i)for(let t of e.not)a.get(t)?.not.add(e.id);function o(e){let t=/* @__PURE__ */ new Map;for(let n of i)for(let r of[...e(n).cards,...e(n).also])t.set(r,(t.get(r)??/* @__PURE__ */ new Set).add(n.id));return t}const s={en:o(e=>e.words.en),es:o(e=>e.words.es),icons:o(e=>e.icons)},c=(e,t)=>s[(e=>/\p{Extended_Pictographic}/u.test(e))(e)?`icons`:t].get(e)??/* @__PURE__ */ new Set,l=(e,t,n)=>n===`icons`?e.icons.cards:n===`words`?e.words[t].cards:[...e.words[t].cards,...e.icons.cards],u=(e,t)=>t.every(t=>t!==e&&!e.not.has(t.id));function d(e,t,n,r,a,o=[]){let s=i.filter(e=>e.level<=t.hardest&&l(e,n,r).length>=a),c=o.slice();for(;c.length<t.groups;){let n=s.filter(e=>u(e,c));if(!n.length)return null;let r=new Set(c.map(e=>e.theme)),i=n.filter(e=>r.has(e.theme)),a=n.filter(e=>!r.has(e.theme)),o=c.length&&i.length&&e.chance(t.close)?i:a.length?a:n,l=o.filter(e=>e.level>1);c.push(e.pick(t.hardest>1&&l.length&&e.chance(.35)?l:o))}return c}const f=(e,t,n)=>{let r=c(e,n);return t.flatMap((e,t)=>r.has(e.id)?[t]:[])};function p(e,t,n,r,i,a,{first:o=[],longest:s=13}={}){let c=t[n],l=e=>!o.includes(e)&&(e=>Math.max(...e.split(/[\s-]+/).map(e=>e.length)))(e)<=s&&f(e,t,i).length===1,u=t=>e.shuffle(t.filter(l)),d=a===`icons`?[]:u(c.words[i].cards),p=a===`words`?[]:u(c.icons.cards),m=r-o.length,h=a===`mixed`?Math.min(p.length,e.range(0,Math.ceil(m/2))):p.length,g=[...o,...p.slice(0,Math.min(h,m))];return g.push(...d.slice(0,r-g.length)),g.length<r&&a===`mixed`&&g.push(...p.slice(h,h+r-g.length)),g.length===r?g:null}const m=[{id:`en`,name:`English`},{id:`es`,name:`Español`}],h=[{id:`solitaire`,name:`Solitaire`,blurb:`Uncover the cards and build each group in its own slot.`},{id:`groups`,name:`Groups`,blurb:`The groups are named at the top. Tap everything that belongs to each one.`},{id:`mystery`,name:`Mystery`,blurb:`Nobody tells you the groups. Find four that go together.`}],g=[{id:`mixed`,name:`Words and icons`,blurb:`Some cards are words, some are pictures.`},{id:`words`,name:`Words only`,blurb:`Every card is a word.`},{id:`icons`,name:`Icons only`,blurb:`Every card is a picture. Only the group names are written.`}],_={easy:{groups:5,hardest:1,close:0,columns:[2,3,4,5],slots:4,size:[3,5]},medium:{groups:7,hardest:2,close:.2,columns:[5,5,5,6,6],slots:3,size:[3,5]},hard:{groups:9,hardest:2,close:.5,columns:[6,6,7,7,7],slots:4,size:[3,6]},expert:{groups:10,hardest:3,close:.7,columns:[6,6,7,7,7],slots:3,size:[3,6]}},v={easy:{groups:4,hardest:1,close:0,traps:0},medium:{groups:5,hardest:2,close:.25,traps:0},hard:{groups:6,hardest:2,close:.5,traps:1},expert:{groups:7,hardest:3,close:.7,traps:3}},y={solitaire:[{id:`easy`,name:`Easy, 5 groups`},{id:`medium`,name:`Medium, 7 groups`},{id:`hard`,name:`Hard, 9 groups`},{id:`expert`,name:`Expert, 10 groups`}],groups:[{id:`easy`,name:`Easy, 4 groups`},{id:`medium`,name:`Medium, 5 groups`},{id:`hard`,name:`Hard, 6 groups`},{id:`expert`,name:`Expert, 7 groups`}]};function b(e){let[t,n,r]=e.split(`-`);if(!m.some(e=>e.id===t)||!h.some(e=>e.id===n)||!g.some(e=>e.id===r))throw Error(`There is no association type called "${e}"`);return{language:t,style:n,kind:r}}m.flatMap(e=>h.flatMap(t=>g.map(n=>({id:((e,t,n)=>`${e}-${t}-${n}`)(e.id,t.id,n.id),name:`${t.name}, ${n.name.toLowerCase()}${e.id===`es`?`, Spanish`:``}`,label:n.name,blurb:n.blurb,levels:t.id===`solitaire`?y.solitaire:y.groups,facets:{language:e.id,style:t.id}}))));const x={from:-2,to:-1};function S(e){let{columns:t,stock:n,slots:r}=e.deal;return{columns:t.map(e=>({down:e.slice(0,-1),up:e.slice(-1)})),slots:Array.from({length:r},()=>null),stock:n.slice(),waste:[],done:[]}}const C=(e,t)=>t===-1?e.waste.slice(-1):t>=0&&t<100?e.columns[t].up:[],w=(e,t)=>e.reduce((e,n)=>e+ +(n.group===t&&!n.crown),0);function T(e,t,{from:n,to:r}){if(n===-2)return t.stock.length||t.waste.length?null:`nothing`;let i=C(t,n);if(!i.length||n===r)return`nothing`;let{group:a}=e[i[0]],o=!!e[i.at(-1)].crown;if(r>=100){let e=t.slots[r-100];return e?e.group===a?null:`different`:o?null:`needs-crown`}let s=t.columns[r].up;if(!s.length)return n>=0&&!t.columns[n].down.length?`pointless`:null;let c=e[s.at(-1)];return c.crown?`closed`:c.group===a?null:`different`}function E(e,t,{from:n,to:r}){if(n===-2){t.stock.length?t.waste.push(t.stock.pop()):(t.stock=t.waste.reverse(),t.waste=[]);return}let i=C(t,n).slice();if(n===-1)t.waste.pop();else{let e=t.columns[n];e.up=e.down.length?[e.down.pop()]:[]}if(r<100){t.columns[r].up.push(...i);return}let a=r-100,{group:o}=e[i[0]],s=t.slots[a]??={group:o,cards:[]};s.cards.push(...i.filter(t=>e[t].crown),...i.filter(t=>!e[t].crown)),s.cards.length===w(e,o)+1&&(t.slots[a]=null,t.done.push({group:o,slot:a}))}function D(e,t,n=2500){let r=Math.max(...e.map(e=>e.group))+1,i=Array.from({length:r},(t,n)=>w(e,n)),a=Array.from({length:r},(t,n)=>e.findIndex(e=>e.crown&&e.group===n)),o=Array.from({length:r},(t,n)=>e.flatMap((e,t)=>e.group===n?[t]:[])),{length:s}=t.slots,c=t=>e[t[0]].group,l=t=>!!e[t.at(-1)].crown,u=e=>{e.up=e.down.length?[e.down.pop()]:[]},d=t=>{let n=[];for(let i=!0;i;){i=!1;for(let e of t.columns)for(;e.up.length&&t.open.includes(c(e.up));)u(e),i=!0;for(let n of t.pool)t.open.includes(e[n].group)&&(t.pool.delete(n),i=!0);let a=new Set(t.columns.flatMap(t=>t.down.map(t=>e[t].group))),o=t.open.filter(e=>!a.has(e)&&!t.columns.some(t=>t.up.length&&c(t.up)===e));if(o.length&&(t.open=t.open.filter(e=>!o.includes(e)),t.done+=o.length,i=!0),!i&&t.open.length<s)for(let e=0;e<r;e++){if(a.has(e))continue;let r=f(t,e);if(r){n.push(r),p(t,e),i=!0;break}}}return n},f=(e,t)=>{let n=a[t];if(e.pool.has(n))return{card:n,to:100};let r=e.columns.find(e=>e.up.at(-1)===n);return r?{card:r.up[0],to:100}:null},p=(e,t)=>{e.pool.delete(a[t]);let n=e.columns.find(e=>e.up.at(-1)===a[t]);n&&u(n),e.open.push(t)},m=e=>({columns:e.columns.map(e=>({down:e.down.slice(),up:e.up.slice()})),open:e.open.slice(),done:e.done,pool:new Set(e.pool)}),h=t=>{let n=[];if(t.columns.forEach((e,r)=>{if(!e.up.length)return;let i=c(e.up),a=!1;t.columns.forEach((t,o)=>{if(r===o)return;let s=e=>{e.columns[o].up.push(...e.columns[r].up),u(e.columns[r])},d={card:e.up[0],to:o};if(t.up.length){if(c(t.up)!==i||l(t.up))return;n.push({step:d,run:s,worth:60-e.down.length*3-(l(e.up)?15:0)})}else e.down.length&&!a&&(a=!0,n.push({step:d,run:s,worth:20-e.down.length*2}))})}),t.open.length<s)for(let i=0;i<r;i++){let r=f(t,i);if(!r)continue;let a=t.columns.reduce((t,n)=>{let r=n.down.findIndex(t=>e[t].group===i);return t+(r<0?0:n.down.length-r)},0);n.push({step:r,run:e=>p(e,i),worth:40-a*3})}return n.sort((e,t)=>t.worth-e.worth)},g=/* @__PURE__ */ new Set,_=n,v=e=>{let t=d(e);if(e.done===r)return t;let n=e.columns.map(e=>`${e.down.length?e.down.at(-1):`-`}:${e.up.slice().sort((e,t)=>e-t).join()}`).sort().join(`|`)+`/${e.open.slice().sort().join()}`;if(g.has(n)||_--<=0)return null;g.add(n);for(let{step:n,run:r}of h(e)){let i=m(e);r(i);let a=v(i);if(a)return[...t,n,...a]}return null},y=v({columns:t.columns.map(e=>({down:e.down.slice(),up:e.up.slice()})),open:t.slots.flatMap(e=>e?[e.group]:[]),done:t.done.length,pool:/* @__PURE__ */ new Set([...t.stock,...t.waste])});return y&&function(e,t,n,r,i){let a=(e=>({columns:e.columns.map(e=>({down:e.down.slice(),up:e.up.slice()})),slots:e.slots.map(e=>e&&{group:e.group,cards:e.cards.slice()}),stock:e.stock.slice(),waste:e.waste.slice(),done:e.done.slice()}))(t),o=[],s=n.slice(),c=t=>{o.push(t),E(e,a,t)},l=i.length;for(;a.done.length<l&&o.length<r;){let t=[...a.columns.keys(),-1],n=t=>{let n=t===-1?a.waste.at(-1):a.columns[t].up[0];return n===void 0?-1:a.slots.findIndex(t=>t?.group===e[n].group)},r=t.find(e=>n(e)>=0);if(r!==void 0){c({from:r,to:100+n(r)});continue}let i=s[0];if(i){let t=!a.stock.includes(i.card)&&!a.waste.includes(i.card)&&!a.columns.some(e=>e.up.includes(i.card)||e.down.includes(i.card)),n=a.waste.at(-1)===i.card?-1:a.columns.findIndex(e=>e.up.includes(i.card)),r=i.to===100?100+a.slots.indexOf(null):i.to;if(t){s.shift();continue}if((n!==-1||a.waste.at(-1)===i.card)&&r!==99&&!T(e,a,{from:n,to:r})){c({from:n,to:r}),s.shift();continue}}if(T(e,a,x))return null;c(x)}return a.done.length===l?o:null}(e,t,y,i.reduce((e,t)=>e+t,0)*40,o)}function O(t){let{style:n}=b(t.mode);if(!(n===`solitaire`?_:v)[t.level])throw Error(`There is no level called "${t.level}"`);let r=e(`associations/${t.mode}/${t.level}/${t.seed}`);for(let e=0;e<400;e++){let e=n===`solitaire`?k(r,t.mode,_[t.level]):A(r,t.mode,v[t.level]);if(e)return e}throw Error(`No fair puzzle came up`)}function k(e,t,n){let{language:r,kind:i}=b(t),[a,o]=n.size,s=d(e,n,r,i,a);if(!s)return null;let c=[];for(let t=0;t<s.length;t++){let n=null;for(let c=e.range(a,o);c>=a&&!n;c--)n=p(e,s,t,c,r,i,{longest:11});if(!n)return null;c.push({text:s[t].name[r],group:t,crown:!0},...n.map(e=>({text:e,group:t})))}let l=n.columns.reduce((e,t)=>e+t,0);if(c.length<l+n.slots)return null;for(let t=0;t<12;t++){let t=e.shuffle(c.map((e,t)=>t)),i=n.columns.map(e=>t.splice(0,e)),a={language:r,names:s.map(e=>e.name[r]),cards:c,deal:{columns:i,stock:t,slots:n.slots,target:0}},o=D(c,S(a));if(o)return a.deal.target=Math.ceil(o.length*1.25/5)*5,a}return null}function A(e,t,n){let{language:r,kind:a}=b(t),o=function(e,t,n){let r=new Map(i.map(e=>[e.id,e]));return i.filter(t=>t.level<=e.hardest).flatMap(i=>l(i,t,n).flatMap(a=>[...c(a,t)].flatMap(o=>{let s=r.get(o);return s!==i&&s.level<=e.hardest&&!i.not.has(o)&&l(s,t,n).length>=6?[{card:a,home:i,other:s}]:[]})))}(n,r,a),s=[],u=[];for(let t=0;t<40&&u.length<n.traps;t++){let t=e.pick(o),r=[t.home,t.other].filter(e=>!s.includes(e));u.some(e=>e.card===t.card||e.home===t.home)||s.length+r.length>n.groups||r.some(e=>s.some(t=>e.not.has(t.id)))||(s.push(...r),u.push(t))}let m=d(e,n,r,a,4,s);if(!m)return null;let h=[];for(let t=0;t<m.length;t++){let n=p(e,m,t,4,r,a,{first:u.flatMap(e=>e.home===m[t]?[e.card]:[])});if(!n)return null;h.push(...n.map(e=>({text:e,group:t})))}if(new Set(h.map(e=>e.text)).size<h.length)return null;let g=e.shuffle(h),_=g.map(e=>f(e.text,m,r));return function(e,t){let n=Array.from({length:t},()=>4),r=e.slice().sort((e,t)=>e.length-t.length),i=e=>{if(e===r.length)return 1;let t=0;for(let a of r[e])if(n[a]&&(n[a]--,t+=i(e+1),n[a]++,t>1))break;return t};return i(0)}(_,m.length)===1?{language:r,names:m.map(e=>e.name[r]),cards:g,fits:_}:null}export{O as generateAssociation};