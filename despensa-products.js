/* Sustituye image, width, height y alt al recibir fotografías originales. Textos tomados del material aportado por el cliente. */
const D = 'assets/despensa/';
window.ProductWorld.init({
  mount: '#familias',
  order: ['Carbonell','Gallina Blanca','Don Simón','Pasta El Pavo','Pasta Gallo','Helios','Calvo','Villa Campo','Luengo','Prima','Básicos de cocina','Cervezas y refrescos','Voll-Damm','Borges','Carmencita','La Ballena'],
  sections: [
    {
      template: 'editorial', id: 'calvo-alimentacion-recetas', gridId: 'calvo-recetas', family: 'Calvo', color: '#fbf6e8', ink: '#1f5a3a', columns: 3,
      logo: {image:'assets/despensa/calvo-logo.png', width:558, height:240, alt:'Calvo'},
      eyebrow: 'La colección en la mesa', title: 'Conservas con receta.',
      description: 'Las referencias de la edición limitada, presentadas junto a platos pensados para cada una.',
      products: [
        {name:'Sardinillas con cebolla pochada', description:'Sardinillas en salsa con cebolla pochada.', image:D+'calvo-receta-sardinillas-cebolla.png', width:482, height:361, cover:true, alt:'Lata Calvo de sardinillas en salsa con cebolla pochada junto a un plato servido'},
        {name:'Sardinillas con tomate seco', description:'Sardinillas en salsa con tomate seco.', image:D+'calvo-receta-sardinillas-tomate.png', width:483, height:361, cover:true, alt:'Lata Calvo de sardinillas en salsa con tomate seco junto a un plato servido'},
        {name:'Mejillones al albariño', description:'Mejillones en salsa de vino albariño.', image:D+'calvo-receta-mejillones-albarino.png', width:481, height:361, cover:true, alt:'Lata Calvo de mejillones en salsa de vino albariño junto a un plato servido'},
        {name:'Ventresca escabechada', description:'Ventresca de atún claro escabechada.', image:D+'calvo-receta-ventresca.png', width:482, height:440, cover:true, alt:'Lata Calvo de ventresca de atún claro escabechada junto a un plato servido'},
        {name:'Mejillones en salsa gallega', description:'Mejillones en salsa gallega, listos para una mesa navideña.', image:D+'calvo-receta-mejillones-gallega.png', width:483, height:440, cover:true, alt:'Latas Calvo de mejillones en salsa gallega y aperitivo servido'},
        {name:'La colección completa', description:'Las latas de la edición limitada.', image:D+'calvo-coleccion-gourmet.jpg', width:1500, height:986, cover:true, alt:'Colección de latas Calvo de edición limitada sobre una mesa'}
      ]
    },
    {
      template: 'editorial', id: 'calvo-hosteleria', gridId: 'calvo-coleccion', family: 'Calvo · Colección', color: '#fbf6e8', ink: '#1f5a3a', columns: 1,
      logo: {image:'assets/despensa/calvo-logo.png', width:558, height:240, alt:'Calvo'},
      eyebrow: 'Para la mesa gourmet', title: 'Conservas de autor.',
      description: 'Latas de edición limitada que también se sirven en hostelería, para una carta o un aperitivo gourmet.',
      products: [
        {name:'La colección completa', description:'La lata «Recetas Gourmet» y, a su alrededor, las latas pequeñas de la edición limitada Luis Calvo.', image:D+'calvo-coleccion-gourmet.jpg', width:1500, height:986, cover:true, alt:'Colección de latas Calvo de edición limitada sobre una mesa'}
      ]
    },
    {
      template: 'range', family: 'Calvo · Formatos', color: '#dce8f2', ink: '#143a5e',
      eyebrow: 'Del plato a la barra', title: 'Formatos que aguantan la rotación.',
      description: 'Bolsas y latas de gran formato Calvo e Isabel, pensadas para abrirse fácil, ocupar menos y servir con ritmo. Isabel, en bolsa de 1 kg: «sabor y calidad de primera».',
      products: [
        {name:'Atún Eureka', description:'Atún en trozos en aceite de girasol.', image:D+'calvo-hosteleria-eureka.png', width:332, height:477, alt:'Bolsa Eureka de atún en trozos en aceite de girasol'},
        {name:'Atún Isabel · bolsa de 1 kg', description:'Atún en aceite de girasol en bolsa de 1 kg, para cocina profesional.', image:D+'isabel-atun-bolsa-1kg.png', width:350, height:480, alt:'Bolsa Isabel de atún en aceite de girasol de 1 kg'},
        {name:'Calamares en tinta', description:'Calvo, calamares en tinta en formato bolsa.', image:D+'calvo-hosteleria-calamares-tinta.png', width:671, height:956, alt:'Bolsa Calvo de calamares en tinta'},
        {name:'Calamares en salsa americana', description:'Calvo, calamares en salsa americana en formato bolsa.', image:D+'calvo-hosteleria-calamares-americana.png', width:334, height:478, alt:'Bolsa Calvo de calamares en salsa americana'},
        {name:'Atún en aceite de oliva · lata de 750 g', description:'Atún Calvo en aceite de oliva, en lata de gran formato de 750 g.', image:D+'calvo-hosteleria-atun-lata-750g.png', width:364, height:271, alt:'Lata de gran formato de atún Calvo'}
      ]
    },
    {
      template: 'destacado', id: 'calvo-destacado', family: 'Calvo · Atún claro', color: '#00629f', ink: '#ffffff', dark: true,
      cta: {label:'Ver referencias', href:'#calvo-atun'},
      tabs: [
        {tab:'Oliva', color:'#5f6b17', title:'Atún claro en aceite de oliva', text:'Sabor tradicional y calidad excepcional. Nuestros lomos seleccionados y elaborados con aceite de oliva La Española son ideales para quienes valoran los ingredientes de siempre y buscan elevar los momentos cotidianos elaborando ensaladas y platos sabrosos con un toque auténtico. Una elección clásica para tus mejores recetas.', pack:{image:D+'calvo-dest-oliva-pack.png', width:1000, height:481, alt:'Pack de atún claro Calvo en aceite de oliva La Española'}, photos:[{image:D+'calvo-dest-oliva-plato2.jpg', width:640, height:885, alt:'Ensalada de espinacas y aguacate'}, {image:D+'calvo-dest-oliva-plato.jpg', width:640, height:885, alt:'Bol de ensalada con atún claro Calvo'}]},
        {tab:'Girasol', color:'#00629f', title:'Atún claro en aceite de girasol', text:'Versatilidad y sabor que se adapta a ti. Con solomillo de atún claro y textura inigualable, es perfecto para tu día a día. Una opción equilibrada, práctica y siempre deliciosa.', pack:{image:D+'calvo-dest-girasol-pack.png', width:1000, height:477, alt:'Pack de atún claro Calvo en aceite de girasol'}, photos:[{image:D+'calvo-dest-girasol-plato.jpg', width:640, height:885, alt:'Tosta con tomate y atún claro Calvo'}, {image:D+'calvo-dest-girasol-plato2.jpg', width:640, height:885, alt:'Tosta de tomate y atún sobre tabla'}]}
      ]
    },
    {
      template: 'destacado', id: 'calvo-mejillones', family: 'Calvo · Mejillones', color: '#c4821b', ink: '#ffffff', dark: true,
      cta: {label:'Ver referencias', href:'#calvo-mejillones-lista'},
      tabs: [
        {tab:'Escabeche', title:'Mejillones en escabeche', text:'Sabor y disfrute con la receta de toda la vida. Perfectos para quienes disfrutan de los aperitivos con carácter y buscan un momento de puro placer. Su textura delicada y el característico sabor de nuestro escabeche clásico los convierten en una opción perfecta y deliciosa para los amantes de los productos del mar.', framed:true, pack:{image:D+'calvo-dest-mej-lata.png', width:408, height:304, alt:'Lata de mejillones en escabeche Calvo, 8/12 piezas'}, photos:[{image:D+'calvo-dest-mej-slide2.png?v=2', width:585, height:716, alt:'Mejillones en escabeche con tostas'}, {image:D+'calvo-dest-mej-slide1.png', width:499, height:658, alt:'Mejillones en escabeche con patatas fritas'}]}
      ]
    },
    {
      template: 'video', id: 'calvo-video', family: 'Calvo · Vídeo', color: '#eaf1f8', ink: '#143a5e',
      eyebrow: 'Vídeo de la marca', title: 'Calvo, vuelca fácil.',
      note: 'Disfruta de la misma cantidad de atún, con el nuevo envase Vuelca Fácil.',
      video: {src:'assets/video/calvo-vuelca-facil.mp4', poster:'assets/video/calvo-poster.png?v=2', title:'Calvo Vuelca Fácil: disfruta de la misma cantidad de atún', author:'Calvo', small:true}
    },
    {
      template: 'listado', id: 'calvo-alimentacion', family: 'Calvo · Alimentación', color: '#eaf1f8', ink: '#143a5e',
      logo: {image:'assets/despensa/calvo-logo.png', width:558, height:240, alt:'Calvo'},
      eyebrow: 'Alimentación', title: 'Conservas Calvo para tienda y supermercado.',
      description: 'Latas, packs y expositores de atún, calamares y mejillones, y la ensalada mexicana.',
      groups: [
        {title:"Atún en oliva", half:true, items:[
          {name:"Atún en aceite de oliva · expositor", detail:"Pack de 4 × 65 g", image:D+"calvo-ali-atun-oliva-lata.png", width:520, height:213},
          {name:"Atún en aceite de oliva · Vuelca Fácil", detail:"Pack de 4 × 65 g", image:D+"calvo-ali-atun-oliva-vuelca-facil.png", width:520, height:211},
          {name:"Atún claro ventresca en aceite de oliva", detail:"Lata de 115 g", image:D+"calvo-ali-ventresca.png", width:299, height:229}
        ]},
        {title:"Atún en girasol", id:"calvo-atun", half:true, items:[
          {name:"Atún claro en aceite", detail:"Lata de 80 g", image:D+"calvo-ali-atun-girasol-lata.png", width:229, height:220},
          {name:"Atún claro en girasol", detail:"Lata de 160 g", image:D+"calvo-ali-atun-girasol-160.png", width:400, height:440},
          {name:"Atún claro en girasol", detail:"Pack de 4 × 80 g", image:D+"calvo-ali-atun-girasol-3x.png", width:520, height:211},
          {name:"Atún claro en girasol · pack precio redondo", detail:"Pack de 4 × 80 g · PVP marcado: 3 €", image:D+"calvo-ali-atun-girasol-oferta-4x80.png?v=1", width:520, height:172},
          {name:"Atún en girasol · pack precio redondo · envase blanco", detail:"Pack de 4 latas · PVP marcado: 3 €", image:D+"calvo-ali-atun-girasol-oferta-blanco.png?v=1", width:520, height:171},
          {name:"Atún claro en girasol · expositor", detail:"Pack de 4 × 65 g", image:D+"calvo-ali-atun-girasol-3x.png", width:520, height:211}
        ]},
        {title:"Atún en escabeche y al natural", items:[
          {name:"Atún claro en escabeche", detail:"Pack de 4 × 80 g", image:D+"calvo-ali-atun-escabeche-pack.png", width:520, height:219},
          {name:"Atún claro al natural", detail:"Pack de 4 × 80 g", image:D+"calvo-ali-atun-natural-pack.png", width:520, height:219}
        ]},
        {title:"Calamares", items:[
          {name:"Calamares en salsa americana", detail:"Lata de 115 g", image:D+"calvo-ali-calamares-americana.png", width:520, height:396},
          {name:"Calamares en salsa americana", detail:"Pack de 3", image:D+"calvo-ali-calamares-americana-pack.png", width:520, height:218},
          {name:"Calamares en tinta", detail:"Lata de 115 g", image:D+"calvo-ali-calamares-tinta.png", width:520, height:395},
          {name:"Calamares en tinta", detail:"Pack de 3 × 80 g", image:D+"calvo-ali-calamares-tinta-pack.png", width:520, height:218}
        ]},
        {title:"Mejillones", id:"calvo-mejillones-lista", items:[
          {name:"Mejillones en escabeche 8/12", detail:"Lata de 115 g", image:D+"calvo-ali-mejillones-8-12-hd.png?v=1", width:520, height:394},
          {name:"Mejillones gigantes 6/8", detail:"Lata", image:D+"calvo-ali-mejillones-6-8.png?v=1", width:520, height:394},
          {name:"Mejillones en escabeche 13/18", detail:"Pack de 2 latas", image:D+"calvo-ali-mejillones-13-18.png", width:520, height:394},
          {name:"Mejillones en escabeche nacionales", detail:"Pack de 3 + 1", image:D+"calvo-ali-mejillones-escabeche-pack.png", width:520, height:223}
        ]},
        {title:"Ensaladas", items:[
          {name:"Ensalada mexicana", detail:"Envase de 150 g", image:D+"calvo-ali-ensalada-mexicana.png", width:201, height:226}
        ]}
      ]
    },
    {
      template: 'lineup', id: 'gallina-blanca', family: 'Gallina Blanca', color: '#fff0b8', ink: '#6b1a12',
      eyebrow: 'Caldos', title: 'Gallina Blanca. Caldos profesionales.',
      logo: {image:D+'gallina-blanca-logo.png', width:726, height:185, alt:'Gallina Blanca'},
      cartel: 'Hay caldo',
      sugerencia: {title:'Te recomendamos: Solera', text:'Por costumbre de la zona, al caldo se le echa un chorrito de vino. Para tenerlo siempre a mano en la cocina, Solera: un blanco envejecido en bag in box de 5 litros.', image:'assets/despensa/bib-solera-5l-recorte.png', width:498, height:599, alt:'Caja de bag in box de vino blanco Solera de 5 litros'},
      ilustracion: {image:D+'ilustracion-marmita-sopa.png?v=3', width:330, height:546, pie:'Marmita ejemplo, no incluida.'},
      variants: [
        {name:'Caldo de carne · bolsa de 0,5 L', description:'Caldo de carne concentrado profesional, sin gluten: 0,5 L de concentrado + 3,5 L de agua = 4 L de caldo reconstituido. Agitar antes de usar. Verter el contenido en un recipiente, añadir 3,5 litros de agua y calentar removiendo de vez en cuando.', image:D+'gallina-blanca-caldo-carne-0-5l.png', width:450, height:710, alt:'Bolsa de 0,5 L de Caldo de carne profesional Gallina Blanca, sin gluten, con rendimiento de 4 L'},
        {name:'Avecrem · caldos en polvo · envase de 1 kg', description:'Caldos Gallina Blanca en polvo, envase de 1 kg y sin gluten: Caldo de ave (código 13002), Caldo de pescado (13001) y Avecrem de pollo (13000). En la foto, junto a ellos, el de verduras.', image:D+'avecrem-botes-1kg.png', width:987, height:569, alt:'Botes de Avecrem de Gallina Blanca de 1 kg: caldo de verduras, de carne, de pollo y de pescado, sin gluten'}
      ]
    },
    {
      template: 'lineup', id: 'pasta-el-pavo', family: 'Pasta El Pavo', color: '#f6e3b4', ink: '#6b1a12',
      eyebrow: 'Pasta para hostelería', title: 'Pasta El Pavo, en formato de cocina.',
      note: 'Pasta El Pavo en bolsa de 5 kg, espagueti en caja de 6 kg (bolsas de 1 kg) vegetal en sacos de 3 kg y lasaña al huevo Gallo Horeca de 4,2 kg.',
      variants: [
        {name:'Macarrón · bolsa de 5 kg', description:'Pasta El Pavo, macarrón, bolsa de 5 kilos.', image:D+'pasta-el-pavo-macarron-5kg.png?v=1', width:429, height:900, alt:'Bolsa de macarrón El Pavo de 5 kg'},
        {name:'Fideo · bolsa de 5 kg', description:'Pasta El Pavo, fideo, bolsa de 5 kilos.', image:D+'pasta-el-pavo-fideo-5kg.png?v=1', width:829, height:900, alt:'Fideo El Pavo en bolsa de 5 kg'},
        {name:'Espagueti · caja de 6 kg', description:'Pasta El Pavo, espagueti: caja de 6 kilos con 6 bolsas de 1 kilo cada una.', image:D+'pasta-el-pavo-espagueti-6kg.png?v=1', width:440, height:184, alt:'Espagueti El Pavo en caja de 6 kg'},
        {name:'Vegetal espirales · saco de 3 kg', description:'Pasta vegetal El Pavo, espirales, saco de 3 kilos.', image:D+'pasta-el-pavo-vegetal-espirales-3kg.png?v=1', width:680, height:900, alt:'Saco de pasta vegetal El Pavo espirales de 3 kg'},
        {name:'Vegetal macarrón · saco de 3 kg', description:'Pasta vegetal El Pavo, macarrón, saco de 3 kilos.', image:D+'pasta-el-pavo-vegetal-macarron-3kg.png?v=1', width:452, height:900, alt:'Saco de pasta vegetal El Pavo macarrón de 3 kg'},
        {name:'Vegetal pajaritas · saco de 3 kg', description:'Pasta vegetal El Pavo, pajaritas, saco de 3 kilos.', image:D+'pasta-el-pavo-vegetal-pajaritas-3kg.png?v=1', width:734, height:546, alt:'Pasta vegetal El Pavo pajaritas, saco de 3 kg'},
        {name:'Lasaña al huevo Gallo Horeca · 4,2 kg', description:'Placas de lasaña al huevo Gallo Horeca: 300 placas, caja de 4,2 kilos.', image:D+'lasana-gallo-horeca-4-2kg.png?v=1', width:720, height:402, alt:'Caja de 300 placas de lasaña al huevo Gallo Horeca de 4,2 kg'}
      ]
    },
    ...(function () {
      /* Categorías Helios: una tarjeta por familia de cada vista; el botón despliega solo los artículos de esa categoría */
      const HS = window.HELIOS_SECTIONS || [];
      const sl = x => String(x || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 48);
      const hid = fam => { const x = HS.find(s => s.family === fam); return x ? (x.id || sl((x.family || '') + ' ' + (x.title || ''))) : ''; };
      const H = D + 'helios/';
      const mk = (id, title, list) => ({ template: 'categorias', id: id, family: 'Helios · Categorías', label: 'Helios', color: '#f4efe6', ink: '#3f5a2c',
        logo: { image: D + 'helios-logo.png', width: 524, height: 194, alt: 'Helios' }, eyebrow: 'Cultivo local', title: title,
        cards: list.filter(c => hid(c[0])).map(c => ({ name: c[1], image: c[2].indexOf('/') > -1 ? c[2] : H + c[2] + (c[2].indexOf('?') > -1 ? '' : '?v=3'), width: c[3], height: c[4], color: c[5], alt: c[6], target: hid(c[0]) })) });
      return [
        mk('helios-categorias', 'Nuestras categorías', [
          ['Helios · Mermeladas extra', 'Mermeladas extra', 'mermelada-extra-de-fresa-340g.png', 348, 460, '#a30a0a', 'Tarro de mermelada extra de fresa Helios'],
          ['Helios · Mermeladas 0%', 'Mermeladas sin azúcares añadidos', 'mermelada-0-de-fresa.png', 299, 463, '#5f8a2a', 'Tarro de mermelada 0 % de fresa Helios'],
          ['Helios · Tomate frito y salsas', 'Tomate frito y salsas', 'tomate-frito-570g.png', 249, 465, '#8a7a0a', 'Tarro de tomate frito Helios'],
          ['Helios · Dulces y untables', 'Dulces y untables', 'picos-de-fresa.png', 434, 434, '#b0306a', 'Picos de fresa Helios'],
          ['Helios · Verduras en conserva', 'Verduras en conserva', 'judias-verdes-660g.png', 210, 455, '#2f7a4a', 'Judías verdes Helios en conserva'],
          ['Helios · Confitados y encurtidos', 'Confitados y encurtidos', 'pepinillos-en-vinagre-345g.png', 373, 456, '#5a6b1c', 'Pepinillos en vinagre Helios'],
          ['Helios · Fruta en conserva', 'Fruta en conserva', 'melocoton-en-zumo-de-uva-840g.png', 388, 461, '#c2541c', 'Melocotón en zumo de uva Helios']]),
        mk('helios-categorias-hosteleria', 'Helios para hostelería', [
          ['Helios · Formato individual', 'Formato individual', 'confitura-fresa-mini.png?v=2', 760, 714, '#c4701a', 'Confitura de fresa Helios en formato individual'],
          ['Helios · Tomate frito', 'Tomate frito en formato grande', 'tomate-frito-3kg-lata.png?v=3', 575, 628, '#8a7a0a', 'Lata de tomate frito Helios de 3 kg']])
      ];
    })(),
    ...(window.HELIOS_SECTIONS || []).map(s => (s.template === 'lineup' && s.variants.length >= 2 && s.variants.every(v => v.image)) ? Object.assign({}, s, { template: 'cuadricula', note: '' }) : s),
    {
      template: 'range', id: 'don-simon', family: 'Don Simón', color: '#f0e2c8', ink: '#6e1325',
      logo: {image:D+'don-simon-logo.png', width:492, height:260, alt:'Don Simón'},
      eyebrow: 'Caldos naturales', title: 'Caldos Don Simón.',
      description: 'Caldos 100 % naturales, con verduras frescas y aceite de oliva virgen extra, sin colorantes ni conservantes. En brik de 1 litro: se toman calientes, o sirven de base para pasta, arroces y guisos.',
      products: [
        {name:'Caldo de pollo', description:'Caldo natural de pollo con verduras, en brik de 1 litro.', image:D+'don-simon-caldo-pollo-hd.png', width:335, height:900, alt:'Brik de caldo de pollo Don Simón de 1 litro'},
        {name:'Caldo de cocido', description:'Caldo natural de cocido con verduras, en brik de 1 litro.', image:D+'don-simon-caldo-cocido-hd.png', width:329, height:900, alt:'Brik de caldo de cocido Don Simón de 1 litro'},
        {name:'Caldo para paella y fideuá', description:'Caldo natural para paella o fideuá, en brik de 1 litro.', image:D+'don-simon-caldo-paella.png', width:287, height:900, alt:'Brik de caldo para paella y fideuá Don Simón de 1 litro'},
        {name:'Caldo de pescado y marisco', description:'Caldo natural de pescado con verduras, en brik de 1 litro.', image:D+'don-simon-caldo-pescado-hd.png', width:332, height:900, alt:'Brik de caldo de pescado y marisco Don Simón de 1 litro'}
      ]
    },
    {
      template: 'ambiente', id: 'don-simon-zumos-banner', family: 'Don Simón · Zumos', label: 'Don Simón', color: '#ffe9bd', ink: '#7a3a00',
      eyebrow: 'Zumos de naranja, piña y melocotón',
      image: 'assets/despensa/don-simon-zumos-ambiente.jpg?v=2', width: 1190, height: 560,
      alt: 'Cajón de naranjas y brik de zumo exprimido de naranja Don Simón sobre una mesa, con un naranjal de fondo'
    },
    {
      template: 'lineup', id: 'don-simon-zumos', family: 'Don Simón · Zumos', color: '#ffe9bd', ink: '#7a3a00',
      eyebrow: 'Zumos de naranja, piña y melocotón', title: 'Zumos Don Simón.',
      note: 'Zumo exprimido de naranja, con y sin pulpa, zumos de concentrado en formato de litro, y zumos pequeños de piña y de melocotón. Imágenes pendientes de la marca.',
      variants: [
        {name:'Zumo exprimido de naranja con pulpa · brik de 1 L', description:'Zumo de naranja 100 % exprimido, Selección Valencia, con pulpa, en brik.', image:'assets/despensa/don-simon-naranja-pulpa-1l.png', width:241, height:760, alt:'Brik de zumo exprimido de naranja con pulpa Don Simón, Selección Valencia'},
        {name:'Zumo exprimido de naranja sin pulpa · brik de 1 L', description:'Zumo de naranja 100 % exprimido, Premium Valencia, sin pulpa, en brik.', image:'assets/despensa/don-simon-naranja-sin-pulpa-1l.png', width:242, height:760, alt:'Brik de zumo exprimido de naranja sin pulpa Don Simón, Premium Valencia'},
        {name:'Zumo concentrado de naranja · 1 L', description:'Zumo de naranja, de concentrado, en formato de 1 litro.', image:D+'don-simon-naranja-concentrado-1l.jpg', width:364, height:760, alt:'Brik de zumo de naranja Don Simón de 1 litro'},
        {name:'Zumo de piña, manzana y uva · 1 L', description:'Zumo Don Simón de piña, manzana y uva, enriquecido con vitamina C, en brik de 1 litro.', image:'assets/despensa/don-simon-pina-manzana-uva-1l.png', width:338, height:760, alt:'Brik de 1 litro de zumo Don Simón de piña, manzana y uva'},
        {name:'Zumo de melocotón, manzana y uva · 1 L', description:'Zumo Don Simón de melocotón, manzana y uva, enriquecido con vitamina C, en brik de 1 litro.', image:'assets/despensa/don-simon-melocoton-1l.png', width:338, height:760, alt:'Brik de 1 litro de zumo Don Simón de melocotón, manzana y uva'},
        {name:'Zumo de piña, manzana y uva · brik de 200 ml, pack de 6', description:'Zumo Don Simón de piña, manzana y uva en brik de 200 ml, pack de 6.', image:'assets/despensa/don-simon-pina-manzana-uva-200-pack6.png?v=2', width:701, height:600, alt:'Pack de 6 briks de 200 ml de zumo Don Simón de piña, manzana y uva'},
        {name:'Zumo de naranja · brik de 200 ml, pack de 6', description:'Zumo Don Simón de naranja en brik de 200 ml, pack de 6.', image:'assets/despensa/don-simon-naranja-200-pack6.png', width:700, height:592, alt:'Pack de 6 briks de 200 ml de zumo Don Simón de naranja'},
        {name:'Zumo de melocotón, manzana y uva · brik de 200 ml, pack de 6', description:'Zumo Don Simón de melocotón, manzana y uva en brik de 200 ml, pack de 6.', image:'assets/despensa/don-simon-melocoton-200-pack6.png', width:700, height:600, alt:'Pack de 6 briks de 200 ml de zumo Don Simón de melocotón, manzana y uva'}
      ]
    },
    ...(window.VILLACAMPO_SECTIONS || []),
    {
      template: 'hero', family: 'Prima', id: 'prima-hosteleria', color: '#cf0122', ink: '#ffffff', dark: true,
      eyebrow: 'Salsas Prima', title: 'Salseo del bueno.',
      description: 'Una amplia variedad de deliciosas salsas elaboradas de forma responsable con tu salud, con ingredientes de aquí y la experiencia de más de 40 años a tu lado, acompañando tus platos y trabajando para mejorar cada día. Formatos Prima pensados para hostelería, con el sabor de siempre y tomate 100 % origen España.',
      bottom: 'Cubos, garrafas y botellas de 1,8 kg',
      logo: {image:D+'prima-logo.png', width:430, height:280, alt:'Prima'},
      product: {name:'Formatos de hostelería Prima', image:'assets/despensa/prima/prima-bodegon-hosteleria.png', width:1055, height:406, wide:true, alt:'Formatos de hostelería de Prima: salsa brava y kétchup de 1,8 kg en botella, y cubos de alioli, cheddar y mayonesa de 1,8, 2,9 y 4,4 kg'}
    },
    {
      template: 'lineup', family: 'Prima · Monodosis', id: 'prima-monodosis', color: '#cf0122', ink: '#ffffff', dark: true,
      eyebrow: 'Para la barra y el servicio', title: 'Prima, en bolsita monodosis.',
      variants: [
        {name:'Kétchup · caja de 220 bolsitas de 10 g', description:'Kétchup Prima en bolsita individual, nuevo formato, para servir en mesa, barra y terraza.', image:'assets/despensa/prima/prima-ketchup-lineup.png?v=2', width:999, height:679, alt:'Caja de 220 bolsitas de kétchup Prima de 10 g'},
        {name:'Mayonesa · caja de 220 bolsitas de 10 ml', description:'Mayonesa Prima en bolsita individual, nuevo formato, para servir en mesa, barra y terraza.', image:'assets/despensa/prima/prima-mayonesa-lineup.png?v=2', width:720, height:495, alt:'Caja de 220 bolsitas de mayonesa Prima de 10 ml'},
        {name:'Mostaza · caja de 180 bolsitas de 4 g', description:'Mostaza Prima en bolsita individual, para servir en mesa, barra y terraza.', image:'assets/despensa/prima/prima-mostaza-lineup.png?v=3', width:1100, height:634, alt:'Caja de 180 bolsitas de mostaza Prima de 4 g'}
      ]
    },
    {
      template: 'lineup', id: 'basicos-cocina', family: 'Básicos de cocina', color: '#f7e6d3', ink: '#7a1d10',
      eyebrow: 'Tomate, arroz, azúcar, harina y vino', title: 'Los básicos de tu cocina.',
      note: 'Tomate frito y triturado Orlando, arroz Sos y Brillante, azúcar de la Azucarera, sal La Ballena, maicena, harina Gallo y vino Don Simón en brik: lo de todos los días, en formato de hostelería. Imágenes pendientes de las marcas.',
      variants: [
        {name:'Tomate frito Orlando · brik de 2,1 L', description:'Tomate frito Orlando en brik de 2,1 litros.', image:D+'orlando-tomate-frito-brik.jpg', width:372, height:760, alt:'Brik de tomate frito Orlando'},
        {name:'Tomate triturado Orlando · brik de 2,1 L', description:'Tomate triturado Orlando en brik de 2,1 litros.', image:D+'orlando-tomate-triturado-brik.jpg?v=3', width:349, height:760, alt:'Brik de tomate triturado Orlando'},
        {name:'Tomate frito Orlando · lata de 4,1 kg', description:'Tomate frito Orlando en lata de 4,1 kilos.', image:D+'orlando-tomate-frito-lata.jpg', width:361, height:600, alt:'Lata de tomate frito Orlando'},
        {name:'Arroz Sos', description:'Arroz de la marca Sos, en paquete.', image:D+'arroz-sos-1kg.jpg', width:419, height:760, alt:'Paquete de arroz Sos'},
        {name:'Arroz Brillante · 1 kg', description:'Arroz largo parboiled Brillante, categoría I, en caja de 1 kilo.', image:D+'arroz-brillante-1kg.jpg', width:588, height:760, alt:'Caja de 1 kg de arroz Brillante'},
        {name:'Azúcar Azucarera · 1 kg', description:'Azúcar blanco de La Azucarera, en formato de 1 kilo.', image:D+'azucar-azucarera-1kg.jpg', width:496, height:760, alt:'Paquete de azúcar blanco Azucarera de 1 kg'},
        {name:'Sal marina fina · La Ballena 1 kg', description:'Sal marina de grano fino La Ballena, para sazonar en la cocina diaria.', image:D+'ballena-sal-fina.png', width:296, height:409, alt:'Caja de sal marina fina La Ballena de 1 kg'},
        {name:'Sal marina gruesa · La Ballena 1 kg', description:'Sal marina de grano grueso La Ballena, para cocinar y sazonar.', image:D+'ballena-sal-gruesa.png', width:278, height:389, alt:'Caja de sal marina gruesa La Ballena de 1 kg'},
        {name:'Sal marina fina yodada · La Ballena 1 kg', description:'Sal marina fina con yodo añadido, para sazonar alimentos.', image:D+'ballena-sal-fina-yodada.png', width:365, height:403, alt:'Caja de sal marina fina yodada La Ballena de 1 kg'},
        {name:'Maicena', description:'Maicena, para espesar salsas, cremas y postres.', image:D+'maicena-250g.jpg', width:454, height:760, alt:'Caja de Maizena, harina fina de maíz'},
        {name:'Harina Gallo · 1 kg', description:'Harina de trigo Gallo en formato de 1 kilo.', image:D+'harina-gallo-1kg.jpg', width:340, height:760, alt:'Paquete de harina de trigo Gallo de 1 kg'},
        {name:'Vino blanco Don Simón · brik de 1 L', description:'Vino blanco Don Simón en brik de 1 litro.', image:D+'don-simon-vino-blanco-1l.png', width:379, height:760, alt:'Brik de 1 litro de vino blanco Don Simón'},
        {name:'Vino tinto Don Simón · brik de 1 L', description:'Vino tinto Don Simón en brik de 1 litro.', image:D+'don-simon-vino-tinto-1l.png', width:380, height:760, alt:'Brik de 1 litro de vino tinto Don Simón'}
      ]
    },
    {
      template: 'estante', id: 'pasta-gallo', fondo: D+'fondo-cocina-pasta.jpg?v=1', logo: {image: D+'logo-gallo-tile.png?v=1', width: 300, height: 300, alt: 'Gallo'}, family: 'Pasta Gallo', color: '#fbe9a8', ink: '#7a1d10',
      eyebrow: 'Paquete de 500 g', title: 'Pasta Gallo, de toda la vida.',
      note: 'Pasta Gallo en paquete de 500 g, en doce formatos para cada plato: pasta corta, larga, fideos, fideuá y la gama Ensaladas con tomate y espinacas. Desliza para verlos todos.',
      variants: [
        {name:'Hélices · 500 g', description:'Pasta Gallo, hélices, paquete de 500 g. Siempre al dente, no se pasa y no se pega.', image:D+'pasta-gallo-helices-500g.png?v=1', width:433, height:760, alt:'Paquete de pasta Gallo hélices de 500 g'},
        {name:'Plumas nº 6 · 500 g', description:'Pasta Gallo, plumas nº 6, paquete de 500 g. Siempre al dente, no se pasa y no se pega.', image:D+'pasta-gallo-plumas-500g.png?v=2', width:456, height:760, alt:'Paquete de pasta Gallo plumas nº 6 de 500 g'},
        {name:'Espagueti nº 3 · 500 g', description:'Pasta Gallo, espagueti nº 3, paquete de 500 g. Siempre al dente, no se pasa y no se pega.', image:D+'pasta-gallo-espagueti-3-500g.png?v=1', width:188, height:760, alt:'Paquete de pasta Gallo espagueti nº 3 de 500 g'},
        {name:'Tallarín · 500 g', description:'Pasta Gallo, tallarín, paquete de 500 g. Siempre al dente, no se pasa y no se pega.', image:D+'pasta-gallo-tallarin-500g.png?v=1', width:214, height:760, alt:'Paquete de pasta Gallo tallarín de 500 g'},
        {name:'Fideuá · 500 g', description:'Pasta Gallo, fideuá, paquete de 500 g. Siempre al dente, no se pasa y no se pega.', image:D+'pasta-gallo-fideua-500g.png?v=1', width:431, height:760, alt:'Paquete de pasta Gallo fideuá de 500 g'},
        {name:'Fideo nº 0 · 500 g', description:'Pasta Gallo, fideo nº 0, paquete de 500 g. Absorbe lentamente el caldo.', image:D+'pasta-gallo-fideo-0-500g.png?v=1', width:436, height:760, alt:'Paquete de pasta Gallo fideo nº 0 de 500 g'},
        {name:'Maravilla · 500 g', description:'Pasta Gallo, maravilla, paquete de 500 g. Absorbe lentamente el caldo.', image:D+'pasta-gallo-maravilla-500g.png?v=1', width:412, height:760, alt:'Paquete de pasta Gallo maravilla de 500 g'},
        {name:'Ensaladas margaritas · 500 g', description:'Pasta Gallo Ensaladas, margaritas con tomate y espinacas, paquete de 500 g. Siempre como recién hecha.', image:D+'pasta-gallo-ensalada-margaritas-500g.png?v=1', width:446, height:760, alt:'Paquete de pasta Gallo Ensaladas margaritas con tomate y espinacas de 500 g'},
        {name:'Ensaladas plumas · 500 g', description:'Pasta Gallo Ensaladas, plumas con tomate y espinacas, paquete de 500 g. Siempre como recién hecha.', image:D+'pasta-gallo-ensalada-plumas-500g.png?v=1', width:400, height:760, alt:'Paquete de pasta Gallo Ensaladas plumas con tomate y espinacas de 500 g'},
        {name:'Ensaladas hélices · 500 g', description:'Pasta Gallo Ensaladas, hélices con tomate y espinacas, paquete de 500 g. Siempre como recién hecha.', image:D+'pasta-gallo-ensalada-helices-500g.png?v=1', width:447, height:760, alt:'Paquete de pasta Gallo Ensaladas hélices con tomate y espinacas de 500 g'},
        {name:'Vegetal · 500 g', description:'Pasta Gallo, pasta vegetal, paquete de 500 g.'},
        {name:'Tiburón nº 1 · 500 g', description:'Pasta Gallo, tiburón nº 1, paquete de 500 g. Siempre en su punto.', image:D+'pasta-gallo-tiburon-500g.png?v=1', width:325, height:760, alt:'Paquete de pasta Gallo tiburón nº 1 de 500 g'}
      ]
    },
    {
      template: 'lineup', id: 'cerveza-refrescos', family: 'Cervezas y refrescos', color: '#e4eef5', ink: '#7a1d10',
      eyebrow: 'Cerveza y refrescos en lata', title: 'Bien fría, en lata.',
      note: 'Mahou, Voll-Damm y Amstel Radler en lata, Mahou en litrona de cristal, Voll-Damm en botellín de 25 cl y Coca-Cola en lata, en pack de 12. Fanta, Nestea, Aquarius y Schweppes, en cajas de 24 latas.',
      variants: [
        {name:'Mahou 5 Estrellas · lata, pack de 12', description:'Cerveza Mahou 5 Estrellas en lata de 33 cl, pack de 12.', image:'assets/despensa/mahou-5-estrellas-pack-12-hd.png?v=1', width:760, height:368, alt:'Pack de 12 latas de cerveza Mahou 5 Estrellas con una lata delante'},
        {name:'Mahou Clásica · lata, pack de 12', description:'Cerveza Mahou Clásica en lata de 33 cl, pack de 12.', foto:true, image:'assets/despensa/mahou-clasica-lata-foto.jpg?v=1', width:1200, height:1600, alt:'Una mano abre una lata de Mahou Clásica de 33 cl', extra:[{image:'assets/despensa/mahou-clasica-pack-12.png?v=1', width:760, height:374, alt:'Pack de 12 latas de cerveza Mahou Clásica con una lata delante'}]},
        {name:'Mahou Clásica · litrona de cristal, 1 L', description:'Cerveza Mahou Clásica en botella de cristal de 1 litro.', image:'assets/despensa/mahou-clasica-litrona-1l.png?v=1', width:205, height:700, alt:'Botella de cristal de 1 litro de cerveza Mahou Clásica'},
        {name:'Voll-Damm Doble Malta · lata, caja de 24', description:'Cerveza Voll-Damm Doble Malta en lata de 33 cl, caja de 24.', image:'assets/despensa/voll-damm-lata-caja-24.png?v=1', width:900, height:502, alt:'Caja de 24 latas de cerveza Voll-Damm Doble Malta con una lata delante'},
        {name:'Voll-Damm Doble Malta · pack de 6 botellines de 25 cl', description:'Cerveza Voll-Damm Doble Malta en botellín de 25 cl, pack de 6.', image:'assets/despensa/voll-damm-pack-6x25cl.png?v=1', width:637, height:800, alt:'Pack de 6 botellines de 25 cl de cerveza Voll-Damm Doble Malta'},
        {name:'Amstel Radler · lata de 33 cl, caja de 24', description:'Cerveza Amstel Radler con limón, en lata de 33 cl. Se sirve en cajas de 24 latas.', foto:true, image:'assets/despensa/amstel-radler-lata-foto.jpg?v=1', width:1200, height:1600, alt:'Lata de Amstel Radler entre limones y hielo'},
        {name:'Coca-Cola Sabor Original · lata, pack de 12', description:'Coca-Cola Sabor Original en lata de 330 ml, pack ahorro de 12.', image:'assets/despensa/coca-cola-original-pack-12.png?v=1', width:760, height:384, alt:'Pack ahorro de 12 latas de Coca-Cola Sabor Original con una lata delante'},
        {name:'Coca-Cola Zero Azúcar · lata, pack de 12', description:'Coca-Cola Zero Azúcar en lata de 330 ml, pack ahorro de 12.', image:'assets/despensa/coca-cola-zero-azucar-pack-12.png?v=1', width:760, height:384, alt:'Pack ahorro de 12 latas de Coca-Cola Zero Azúcar con una lata delante'},
        {name:'Fanta Naranja · lata de 330 ml, caja de 24', description:'Fanta Naranja en lata de 330 ml. Se sirve en cajas de 24 latas.', image:'assets/despensa/fanta-naranja-lata.png?v=1', width:250, height:463, alt:'Lata de Fanta Naranja de 330 ml'},
        {name:'Fanta Limón · lata de 330 ml, caja de 24', description:'Fanta Limón en lata de 330 ml. Se sirve en cajas de 24 latas.', image:'assets/despensa/fanta-limon-lata.png?v=1', width:250, height:463, alt:'Lata de Fanta Limón de 330 ml'},
        {name:'Nestea Limón · lata, caja de 24', description:'Nestea Limón en lata. Se sirve en cajas de 24 latas.', image:'assets/despensa/nestea-limon-lata.png?v=1', width:250, height:463, alt:'Lata de Nestea Limón'},
        {name:'Aquarius Naranja · lata, caja de 24', description:'Aquarius Naranja con sales minerales, en lata. Se sirve en cajas de 24 latas.', image:'assets/despensa/aquarius-naranja-lata.png?v=1', width:250, height:463, alt:'Lata de Aquarius Naranja'},
        {name:'Aquarius Limón · lata, caja de 24', description:'Aquarius Limón con sales minerales, en lata. Se sirve en cajas de 24 latas.', image:'assets/despensa/aquarius-lata.png?v=1', width:250, height:463, alt:'Lata de Aquarius Limón'},
        {name:'Schweppes Tónica Original · lata, caja de 24', description:'Schweppes Tónica Original en lata, baja en calorías. Se sirve en cajas de 24 latas.', image:'assets/despensa/schweppes-tonica-lata.png?v=2', width:195, height:463, alt:'Lata de Schweppes Tónica Original'}
      ]
    },
    {
      template: 'hero', family: 'Prima · Botes', id: 'prima-botes-400', color: '#cf0122', ink: '#ffffff', dark: true,
      eyebrow: 'Salsas Prima · bote de 400 g', title: 'Salseo del bueno.',
      description: 'Las salsas de siempre en bote de 400 g: kétchup, mayonesa, mostaza, salsa brava, alioli, barbacoa y la gama Cero. Tomate 100 % origen España.',
      bottom: 'Gama de salsas en bote',
      logo: {image:D+'prima-logo.png', width:430, height:280, alt:'Prima'},
      product: {name:'Gama de salsas Prima', image:D+'prima-gama.png', width:1640, height:517, wide:true, alt:'Gama de salsas Prima: mayonesas, kétchup, mostazas y otras salsas'}
    },
    {
      template: 'ambiente', id: 'prima-maille-banner', family: 'Prima · Maille', label: 'Maille', color: '#f3e7b8', ink: '#2a2118',
      image: D+'maille-ambiente.jpg', width: 1445, height: 800,
      alt: 'Mostaza a la antigua Maille en una cuchara y mostaza de Dijon Maille con pan sobre una tabla de madera'
    },
    {
      template: 'lineup', id: 'prima-maille', family: 'Prima · Maille', color: '#f3e7b8', ink: '#2a2118',
      logo: {image:D+'maille-logo.jpg', width:768, height:531, alt:'Maille, maison fondée en 1747'},
      eyebrow: 'Mostazas · desde 1747', title: 'Maille, la mostaza de Dijon.',
      variants: [
        {name:'Mostaza a l\'Ancienne · 210 g', description:'Mostaza a la antigua Maille, con granos enteros, en tarro de 210 g.', image:D+'maille-ancienne-210g.png', width:513, height:760, alt:'Tarro de mostaza a la antigua Maille de 210 g'},
        {name:'Mostaza Dijon Originale · 215 g', description:'Mostaza de Dijon Maille, en tarro de 215 g.', image:D+'maille-dijon-215g.png', width:510, height:760, alt:'Tarro de mostaza de Dijon Maille de 215 g'}
      ]
    },
    {
      template: 'range', family: 'Carbonell · Koipe', color: '#fff8e6', ink: '#1f6b43',
      logo: {image:'assets/despensa/carbonell-logo.png', width:700, height:375, alt:'Carbonell, desde 1866'},
      eyebrow: 'Aceites', title: 'Carbonell. «Somos lo que cocinamos.»',
      description: 'Virgen Extra 5 L y gama profesional, en el formato que pide tu negocio. Koipe, al lado, para cuando la cocina pide aceite de semillas (Koipe Profesional y Koipe Sol). Y, para el aceite de cada día, Hojiblanca virgen extra en botella de 1 litro; y, de vinagre, Louit (de Jerez) en botella y en cápsulas.',
      products: [
        {name:'Virgen Extra · 5 L', description:'Carbonell, aceite de oliva virgen extra en formato ahorro.', image:D+'carbonell-virgen-extra-5l.png', width:233, height:613, alt:'Garrafa Carbonell Virgen Extra de 5 litros'},
        {name:'Hojiblanca Virgen Extra · 1 L', description:'Hojiblanca «Maestros de Hojiblanca», aceite de oliva virgen extra de origen España, en botella de 1 litro de plástico 100 % reciclado. Se sirve en cajas de 10 botellas.', image:D+'hojiblanca-ove-1l.png?v=1', width:173, height:613, alt:'Botella de aceite de oliva virgen extra Maestros de Hojiblanca de 1 litro'},
        {name:'Monodosis · 10 ml', description:'Carbonell, aceite de oliva virgen extra en cápsulas monodosis de 10 ml. Caja de 120 unidades, para desayunos, bufés y catering.', image:D+'carbonell-capsulas-120.png?v=b8f172e1', width:1497, height:1243, alt:'Caja de 120 cápsulas de 10 ml de aceite de oliva virgen extra Carbonell y una cápsula'},
        {name:'Carbonell Profesional', description:'Aceite de la gama profesional Carbonell.', image:D+'carbonell-carbonell-profesional.png', width:110, height:286, alt:'Garrafa Carbonell Profesional'},
        {name:'Koipe Profesional', description:'Aceite alto oleico, especial para freidora.', image:D+'carbonell-koipe-profesional.png', width:103, height:289, alt:'Garrafa Koipe Profesional'},
        {name:'Koipe Sol', description:'Aceite de girasol Koipe Sol.', image:D+'carbonell-koipe-sol.png', width:103, height:287, alt:'Garrafa Koipe Sol'},
        {name:'Vinagre blanco', description:'Vinagre de vino blanco Carbonell Procer, acidez 6º, en botella PET.', image:D+'carbonell-vinagre-blanco.png', width:436, height:1500, alt:'Botella de vinagre de vino blanco Carbonell Procer'},
        {name:'Louit Vinagre de Jerez Reserva · 250 ml', description:'Louit, vinagre de Jerez Reserva (D.O.P.), en botella de vidrio de 250 ml. Se sirve en cajas de 6.', image:D+'louit-vinagre-jerez-250ml.png?v=1', width:245, height:613, alt:'Botella de vidrio de vinagre de Jerez Reserva Louit de 250 ml'},
        {name:'Louit Vinagre de Jerez · cápsulas 10 ml', description:'Louit, vinagre de Jerez D.O.P. en cápsulas monodosis de 10 ml. Caja de 120 unidades, para bufés, desayunos y catering.', image:D+'louit-vinagre-jerez-capsulas-120.png?v=1', width:522, height:474, alt:'Cápsula monodosis de vinagre de Jerez Louit de 10 ml, caja de 120 unidades'}
      ]
    },
    {
      template: 'lineup', family: 'Carmencita', color: '#f7e7d2', ink: '#5a2410',
      logo: {image:'assets/despensa/carmencita-logo.png', width:700, height:812, alt:'Carmencita'},
      eyebrow: 'Especias y hierbas', title: 'Carmencita. «Cultura del sabor.»',
      note: 'En los formatos PET y gramajes que usa una cocina profesional, servicio tras servicio. Imágenes de Carmencita: ilustración de la especia y, donde aparece, su bote PET',
      variants: [
        {name:'Orégano · 95 g', description:'Orégano seco para dar aroma y sabor a pizzas, pastas, ensaladas y otros platos.', image:D+'carmencita-oregano-pet.png', width:800, height:640, alt:'Orégano, imagen ilustrativa de Carmencita, con el bote PET de Carmencita'},
        {name:'Ajo en polvo · 625 g', description:'Ajo deshidratado y molido, práctico para sazonar carnes, verduras, salsas y guisos.', image:D+'carmencita-ajo-pet.png', width:800, height:640, alt:'Ajo, imagen ilustrativa de Carmencita, con el bote PET de Carmencita'},
        {name:'Guindilla cayena · 160 g', description:'Guindilla cayena para aportar un toque picante a guisos, salsas y otros platos.', image:D+'carmencita-cayena-pet.png', width:800, height:640, alt:'Guindilla cayena, imagen ilustrativa de Carmencita, con el bote PET de Carmencita'},
        {name:'Pimienta negra molida · 510 g', description:'Pimienta negra molida para condimentar carnes, pescados, verduras y salsas.', image:D+'carmencita-pimienta-negra-molida-510g.png', width:239, height:431, alt:'Bote de pimienta negra molida Carmencita, 510 g'},
        {name:'Perejil · 110 g', description:'Perejil seco para añadir sabor y aroma a guisos, sopas, pescados y salsas.', image:D+'carmencita-perejil-pet.png', width:800, height:640, alt:'Perejil, imagen ilustrativa de Carmencita, con el bote PET de Carmencita'},
        {name:'Pimentón dulce · 490 g', description:'Pimentón dulce para dar color y sabor a arroces, guisos, carnes y verduras.', image:D+'carmencita-pimenton-pet.png', width:800, height:640, alt:'Pimentón, imagen ilustrativa de Carmencita, con el bote PET de Carmencita'},
        {name:'Pimienta blanca molida · 510 g', description:'Pimienta blanca molida, adecuada para sazonar salsas, cremas, pescados y otros platos.', image:D+'carmencita-pimienta-blanca-pet.png', width:800, height:640, alt:'Pimienta blanca, imagen ilustrativa de Carmencita, con el bote PET de Carmencita'},
        {name:'Colorante alimentario · 625 g', description:'Colorante alimentario para aportar un tono dorado a arroces y otros platos.', image:D+'carmencita-colorante-pet.png', width:811, height:640, alt:'Colorante alimentario en polvo, con el bote PET de Carmencita de 625 g'},
        {name:'Laurel en hojas · 40 g', description:'Hojas de laurel para aromatizar guisos, caldos, legumbres y estofados.', image:D+'carmencita-laurel-pet.png', width:800, height:640, alt:'Laurel, imagen ilustrativa de Carmencita, con el bote PET de Carmencita'},
        {name:'Comino en grano · 390 g', description:'Comino entero para condimentar guisos, salsas, escabeches y recetas tradicionales.', image:D+'carmencita-comino-grano-pet.png', width:800, height:640, alt:'Comino, imagen ilustrativa de Carmencita, con el bote PET de Carmencita'},
        {name:'Comino molido · 440 g', description:'Comino molido para incorporar fácilmente a guisos, salsas y otros platos.', image:D+'carmencita-comino-molido-pet.png', width:800, height:640, alt:'Comino, imagen ilustrativa de Carmencita, con el bote PET de Carmencita'},
        {name:'Pimienta negra en grano · 500 g', description:'Granos de pimienta negra para moler o añadir a caldos, guisos y marinados.', image:D+'carmencita-pimienta-negra-pet.png', width:800, height:640, alt:'Pimienta negra, imagen ilustrativa de Carmencita, con el bote PET de Carmencita'},
        {name:'Bicarbonato · 1 kg', description:'Bicarbonato sódico para usos culinarios, como repostería y preparación de masas.', image:'assets/despensa/extra/carmencita_bicarbonato-1kg.png', width:381, height:381, alt:'Carmencita Bicarbonato 1 kg'},
        {name:'Clavo en grano · 550 g', description:'Clavos enteros para aromatizar platos dulces, guisos, caldos y marinados.', image:D+'carmencita-clavo-pet.png', width:800, height:640, alt:'Clavo, imagen ilustrativa de Carmencita, con el bote PET de Carmencita'},
        {name:'Canela en rama · 170 g', description:'Canela en rama para aromatizar postres, bebidas y preparaciones de cocina.', image:D+'carmencita-canela-rama-pet.png', width:800, height:640, alt:'Canela, imagen ilustrativa de Carmencita, con el bote PET de Carmencita'},
        {name:'Canela molida · 410 g', description:'Canela molida para repostería, postres, bebidas y otras recetas.', image:D+'carmencita-canela-molida-pet.png', width:800, height:640, alt:'Canela, imagen ilustrativa de Carmencita, con el bote PET de Carmencita'}
      ]
    },
    {
      template: 'video', family: 'Luengo · Vídeo', color: '#f3ead7', ink: '#4a3416',
      eyebrow: 'Vídeo de la marca', title: 'Luengo, en movimiento.',
      note: 'Legumbres Luengo. Nuestra casa es tu casa.',
      video: {src:'assets/video/luengo-nuestra-casa-es-tu-casa.mp4', poster:'assets/video/luengo-poster.png', title:'Legumbres Luengo. Nuestra casa es tu casa', author:'Legumbres Luengo'}
    },
    {
      template: 'lineup', family: 'Luengo', id: 'luengo-hosteleria', color: '#f3ead7', ink: '#4a3416',
      eyebrow: 'Legumbres secas y cocidas', title: 'Luengo. «Cuando son Luengo, tú lo sabes.»',
      note: 'Más de cien años de legumbres: alubia, garbanzo y lenteja, en saco, frasco y lata de hostelería. Sabor, calidad y textura que se reconocen en el plato. Imagen de la ficha del producto · puede diferir del formato',
      variants: [
        {name:'Alubia blanca · 5 kg', description:'Alubia blanca seca, de grano alargado, en formato de 5 kg.', image:'assets/despensa/luengo/luengo-alubia-blanca-5kg.png', width:300, height:600, alt:'Alubia blanca larga Luengo de 5 kg'},
        {name:'Garbanzo castellano · 5 kg', description:'Garbanzo seco en formato de 5 kg.', image:'assets/despensa/luengo/luengo-garbanzo-castellano-5kg.png', width:300, height:600, alt:'Luengo Garbanzo castellano 5 kg'},
        {name:'Garbanzo pedrosillano · 5 kg', description:'Garbanzo pedrosillano seco en formato de 5 kg.', image:'assets/despensa/luengo/luengo-garbanzo-pedrosillano-5kg.png?v=2', width:300, height:600, alt:'Saco de garbanzo pedrosillano Luengo de 5 kg'},
        {name:'Lenteja castellana · 5 kg', description:'Lenteja castellana seca, de grano grande, en formato de 5 kg.', image:'assets/despensa/luengo/luengo-lenteja-castellana-5kg.png', width:300, height:600, alt:'Luengo Lenteja castellana 5 kg'},
        {name:'Lenteja pardina · 5 kg', description:'Lenteja pardina seca, de grano pequeño y piel fina, en formato de 5 kg.', image:'assets/despensa/luengo/luengo-lenteja-pardina-5kg.png', width:300, height:600, alt:'Lentejas pardina Luengo'},
        {name:'Alubia blanca cocida · lata de 3 kg', description:'Alubias blancas cocidas en formato de hostelería.', image:'assets/despensa/extra/luengo_alubia-blanca-cocida-lata-3kg.png', width:720, height:720, alt:'Luengo Alubia blanca cocida lata 3 kg'},
        {name:'Garbanzos cocidos · lata de 3 kg', description:'Garbanzos cocidos en formato de hostelería.', image:'assets/despensa/extra/luengo_garbanzos-cocidos-lata-3kg.png', width:719, height:719, alt:'Luengo Garbanzos cocidos lata 3 kg'}
      ]
    },
    {
      template: 'lineup', family: 'Luengo · Frascos', id: 'luengo-frascos', color: '#f3ead7', ink: '#4a3416',
      eyebrow: 'Legumbres cocidas', title: 'Luengo, listas para la mesa.',
      note: 'Alubia, garbanzo y lenteja cocidas en frasco de cristal de 570 g: abrir, calentar y servir. Imagen de la ficha del producto · puede diferir del formato',
      variants: [
        {name:'Alubia blanca cocida · frasco de 570 g', description:'Alubias blancas cocidas en conserva, listas para consumir.', image:D+'luengo-alubia-blanca-cocida-570g.png', width:640, height:1144, alt:'Frasco de alubia blanca cocida Luengo'},
        {name:'Alubia de granja cocida · frasco de 570 g', description:'Alubias de granja cocidas en conserva.', image:D+'luengo-alubia-granja-cocida-570g.png', width:640, height:1253, alt:'Luengo Alubia de granja cocida frasco 570 g'},
        {name:'Alubia roja cocida · frasco de 570 g', description:'Alubias rojas cocidas en conserva.', image:D+'luengo-alubia-roja-cocida-570g.png', width:640, height:1155, alt:'Luengo Alubia roja cocida frasco 570 g'},
        {name:'Garbanzos cocidos · frasco de 570 g', description:'Garbanzos cocidos en conserva, listos para añadir a guisos o ensaladas.', image:D+'luengo-garbanzo-cocido-570g.png', width:640, height:1153, alt:'Frasco de garbanzos cocidos Luengo'},
        {name:'Lentejas cocidas · frasco de 570 g', description:'Lentejas cocidas en conserva, listas para consumir.', image:D+'luengo-lentejas-cocidas-570g.png', width:640, height:1159, alt:'Luengo Lentejas cocidas frasco 570 g'}
      ]
    },
    {
      template: 'lineup', id: 'voll-damm', family: 'Voll-Damm', color: '#0b1a16', ink: '#f4efe2', dark: true,
      logo: {image:D+'voll-damm-logo.png?v=2', width:600, height:180, alt:'Voll-Damm Doble Malta'},
      eyebrow: 'Doble Malta', title: 'No amigo, no todas las cervezas son iguales.',
      note: 'Voll-Damm Doble Malta, «Das Original Märzenbier»: cerveza extra elaborada con lúpulos amargos Nugget, Magnum y Taurus y lúpulo aromático de Hallertau.',
      ilustracion: {image:D+'voll-damm-copa.png?v=6', width:380, height:988},
      variants: [
        {name:'Botellín 1/3 (33 cl)', description:'La doble cantidad de malta en la receta hace que sea un producto con mucha fuerza. Con el doble de sabor. El doble de cuerpo. Es algo que se nota en el primer sorbo.', image:D+'voll-damm-botellin-33cl.png?v=1', width:223, height:847, alt:'Botellín de 33 cl de cerveza Voll-Damm Doble Malta'}
      ]
    },
    {
      template: 'lineup', family: 'Borges · Hostelería', color: '#f4e4d0', ink: '#6a1d12',
      logo: {image:'assets/despensa/borges-logo.png', width:883, height:312, alt:'Borges'},
      eyebrow: 'Frutos secos y aperitivos', title: 'Borges, para la barra y la cocina.',
      note: 'Borges Professional: «Ponemos en tu cocina lo mejor del Mediterráneo». Imagen de la gama en formato comercial · puede diferir del formato de hostelería',
      variants: [
        {name:'Cóctel barbacoa · 1 kg', description:'Mezcla de frutos secos con sabor barbacoa, en formato de 1 kg.', image:'assets/despensa/extra/borges_coctel-barbacoa-1kg.png', width:540, height:540, alt:'Borges Cóctel barbacoa 1 kg'},
        {name:'Mix frito · cubo de 2 kg', description:'Mezcla de frutos secos fritos para servir como aperitivo, en cubo de 2 kg.', image:D+'borges-mix-frito-cubo-2kg.png', width:375, height:434, alt:'Mix frito cubo de 2 kg'},
        {name:'Cacahuetes · cubo de 2,5 kg', description:'Cacahuetes en formato grande para hostelería y servicio de aperitivos.', image:D+'borges-cacahuetes-cubo-2-5kg.png', width:434, height:504, alt:'Cacahuetes cubo de 2,5 kg'},
        {name:'Mix barbacoa · cubo de 1,75 kg', description:'Mezcla de aperitivo con sabor barbacoa, en cubo de 1,75 kg.', image:D+'borges-mix-barbacoa-cubo-1-75kg.png', width:546, height:634, alt:'Mix barbacoa cubo de 1,75 kg'},
        {name:'Cacahuete frito · 1 kg', description:'Cacahuetes fritos en formato de 1 kg para aperitivos y hostelería.', image:D+'borges-cacahuetes.png', width:319, height:400, alt:'Bolsa Borges Selección de cacahuetes fritos y salados, imagen de la gama'},
        {name:'Nuez en grano · 1 kg', description:'Nueces sin cáscara en formato de 1 kg, listas para utilizar en cocina y repostería.', image:D+'borges-nueces.png', width:309, height:395, alt:'Bolsa Borges Selección de nueces de California en grano, imagen de la gama'},
        {name:'Pasas sultanas · 1 kg', description:'Pasas sultanas en formato de 1 kg, apropiadas para recetas, ensaladas y repostería.', image:'assets/despensa/extra/borges_pasas-sultanas-1kg.png', width:540, height:540, alt:'Borges Pasas sultanas 1 kg'},
        {name:'Cóctel para ensaladas · 1 kg', description:'Mezcla de frutos secos para añadir a ensaladas, en formato de 1 kg.', image:'assets/despensa/extra/borges_coctel-para-ensaladas-1kg.png', width:540, height:540, alt:'Borges Cóctel para ensaladas 1 kg'},
      ]
    },
    {
      template: 'lineup', family: 'Borges · Siropes', color: '#fbf6ee', ink: '#5b341a',
      logo: {image:'assets/despensa/borges-logo.png', width:883, height:312, alt:'Borges'},
      eyebrow: 'Siropes Exquizito · 1 kg', title: 'El toque final del postre.',
      note: 'La gama Exquizito de Borges, «la solución más dulce para darle el toque final» a postres, helados y copas, en botella de 1 kg.',
      variants: [
        {name:'Sirope de caramelo · 1 kg', description:'Sirope de caramelo para acompañar y decorar postres, helados y otras elaboraciones.', image:D+'borges-sirope-caramelo.png', width:178, height:510, alt:'Botella de sirope de caramelo Borges Exquizito'},
        {name:'Sirope de chocolate · 1 kg', description:'Sirope de chocolate para acompañar y decorar postres y helados.', image:D+'borges-sirope-chocolate.png', width:178, height:510, alt:'Botella de sirope de chocolate Borges Exquizito'},
        {name:'Sirope de frutos rojos · 1 kg', description:'Sirope de frutos rojos para dar sabor y decorar postres y helados.', image:D+'borges-sirope-frutos-rojos.png', width:179, height:510, alt:'Botella de sirope de frutos rojos Borges Exquizito'},
        {name:'Sirope de moka · 1 kg', description:'Sirope de moka para acompañar y decorar postres, helados y bebidas.', image:D+'borges-sirope-moka.png', width:178, height:510, alt:'Botella de sirope de moka Borges Exquizito'},
        {name:'Sirope de galleta caramelizada · 1 kg', description:'Sirope de galleta caramelizada, también conocido como sabor speculoos, para postres y helados.', image:D+'borges-sirope-galleta-1kg.png', width:178, height:510, alt:'Sirope de galleta caramelizada 1 kg'},
        {name:'Sirope de caramelo y mantequilla salada · 1 kg', description:'Sirope de caramelo con mantequilla salada para decorar postres y helados.', image:D+'borges-sirope-caramelo-mantequilla.png', width:178, height:510, alt:'Botella de sirope de caramelo y mantequilla salada Borges Exquizito'}
      ]
    }
  ]
});
