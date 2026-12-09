/* Sustituye image, width, height y alt al recibir fotografías originales. */
window.ProductWorld.init({
  mount: '#familias',
  order: ['Leche Intense|','Leche Pascual|','Leche Classic|','Leche Extra','Vivesoy Barista','Leche Alimentación|','Leche en brik|','Leche Sin Lactosa|','Leche Movit|','Vivesoy Bebidas','Batidos','Natas','Mantequillas','Bebidas Pascual','Bifrutas','Yogikids','Yogures','Postres'],
  sections: [
    {
      template: 'hero', id: 'leche-intense', family: 'Leche Intense', color: '#e8e0d6', ink: '#2b2a3a',
      eyebrow: 'Pascual Profesional · Botella de 1,5 litros', title: 'Leche Pascual Intense',
      description: 'Leche de Bienestar Animal con sabor intenso, envasada en un práctico formato botella de 1,5 l, ofreciendo al profesional de hostelería la mejor relación calidad/precio, así como comodidad en el uso y conservación. La leche Intense/Entera, es ideal para los amantes de la leche por tener un sabor más intenso. Tapón abre fácil «girar y servir» sin aluminio. Las nuevas «estrías» permiten una mayor rigidez y agarre de la botella.',
      backword: 'INTENSE', bottom: '01 — Leche Intense · 1,5 L',
      product: {name:'Leche Pascual Intense · 1,5 L', image:'assets/pascual/intense-cutout.png', width:240, height:688, alt:'Botella de Leche Pascual Profesional Intense de 1,5 litros'}
    },
    {
      template: 'hero', id: 'leche-classic-10l', family: 'Leche Pascual', color: '#efe3d6', ink: '#3a2418',
      eyebrow: 'Pascual Profesional', title: 'Classic. Para la barra y el café.',
      description: 'Leche semidesnatada Classic, más ajustada en precio e ideal para la barra y el café. Leche de Bienestar Animal para hostelería, de sabor suave y con la cremosidad de la leche. Tiene las mismas cualidades de emulsión que la variedad entera por su contenido en proteína.',
      backword: 'CLASSIC', bottom: '02 — Leche Classic semidesnatada · caja de 10 L para tu enfriador',
      product: {name:'Leche Pascual Classic semidesnatada · caja de 10 L', image:'assets/pascual/classic-10l.png', width:333, height:434, alt:'Caja de 10 litros de leche Pascual Profesional Classic, ideal para café'}
    },
    {
      template: 'editorial', id: 'bag-in-box-10l', family: 'Leche Classic', color: '#f1e6da', ink: '#3a2418',
      eyebrow: 'Nuevo formato para hostelería', title: 'Bag in box de 10 litros.',
      description: 'Leche Classic en caja de 10 litros, para llenar el enfriador de leche con una sola acción.',
      side: {
        eyebrow: 'Ventajas del formato · según Pascual Profesional', title: 'Por qué el bag in box.',
        frames: [
          {name:'Menos residuos, más sostenible', description:'Los números no engañan: 49 % menos de residuos y 7 % menos de CO2 por litro movido (vs. botella de 1,5 L).', image:'assets/pascual/ventaja-residuos.png', width:270, height:270, alt:'Icono de reciclaje', color:'#3a2418'},
          {name:'Mayor rentabilidad', description:'Mejor precio, como la emulsión de la leche es mejor, tu rentabilidad puede aumentar hasta un 33 % (comprobado por nuestros maestros baristas).', image:'assets/pascual/ventaja-rentabilidad.png', width:213, height:237, alt:'Icono del euro', color:'#4a2e20'},
          {name:'Almacenamiento más eficiente', description:'Hemos pensado que una forma cúbica sería la mejor y más óptima manera de poder almacenar nuestra leche.', image:'assets/pascual/ventaja-almacenamiento.png', width:273, height:273, alt:'Icono de estantería con cajas', color:'#3a2418'},
          {name:'Mayor rapidez en la operación', description:'Ya no tendrás que ir abriendo mil botellas una a una: a partir de ahora, con una sola acción llenarás tu enfriador con 10 L de nuestra mejor leche.', image:'assets/pascual/ventaja-rapidez.png', width:291, height:291, alt:'Icono de reloj', color:'#4a2e20'}
        ]
      },
      products: [
        {name:'Bag in box · 10 L', description:'La caja de 10 L de Leche Classic junto al enfriador de leche, la taza y la jarra Classic.', image:'assets/pascual/classic-bag-in-box.png', width:1400, height:787, cover:true, alt:'Nuevo formato para hostelería: caja bag in box de Leche Classic de 10 L, enfriador de leche, taza y jarra roja'},
        {name:'Enfriador de leche', description:'Con una sola acción llenas tu enfriador con 10 L de nuestra mejor leche.', image:'assets/pascual/classic-enfriador.png', width:640, height:640, cover:true, alt:'Enfriador de leche Pascual'}
      ]
    },
    {
      template: 'hero', id: 'leche-classic-botella', family: 'Leche Classic', color: '#f1e6da', ink: '#3a2418',
      eyebrow: 'Botella de 1,5 litros', title: 'Leche Pascual Classic Semidesnatada Hostelería',
      description: 'Leche de Bienestar Animal envasada en un práctico formato 1,5 l, ofreciendo al profesional de hostelería la mejor relación calidad/precio, así como comodidad en el uso y conservación. Nuestra leche Classic/Semidesnatada, es una equilibrada combinación de sabor suave y la cremosidad de la leche. Con las mismas cualidades de emulsión de la variedad entera por su contenido en proteína. Tapón abre fácil, girar y servir sin aluminio. Las nuevas «estrías» permiten una mayor rigidez y agarre en la botella.',
      backword: 'CLASSIC', bottom: 'Leche Classic · 1,5 L · semidesnatada · precio más ajustado',
      product: {name:'Leche Pascual Classic · 1,5 L', image:'assets/pascual/classic-botella-1-5l.png', width:168, height:512, alt:'Botella de Leche Pascual Profesional Classic de 1,5 litros'}
    },
    {
      template: 'hero', id: 'leche-extra-creme', family: 'Leche Extra Crème', color: '#1d130d', ink: '#f6ead7', dark: true, mirror: true,
      eyebrow: 'Pascual Profesional · Botella de 1,5 litros', title: 'Leche Extra Creme Hostelería',
      description: 'La mejor Leche para el mejor café. Una leche única que le aporta al café con leche un especial aspecto, textura y sabor gracias a su extra de proteína. Fácil y rápida emulsión para una mayor cremosidad.',
      backword: 'EXTRA', bottom: 'Leche Extra Crème · 1,5 L · más proteína láctea · especial hostelería',
      product: {name:'Leche Pascual Extra Crème · 1,5 L, con jarra de leche', image:'assets/pascual/extra-creme-botella-jarra-v3.png', width:766, height:1000, alt:'Botella de Leche Pascual Profesional Extra Crème de 1,5 litros y, a su lado, una jarra negra de espumar con el logo Leche Pascual uperisada Extra Creme Selección'}
    },
    {
      template: 'ambiente', id: 'leche-hogar-banner', family: 'Leche Alimentación', label: 'Leche', color: '#e4ecf6', ink: '#12305a',
      image: 'assets/pascual/leche-entera-familia.jpg', width: 1296, height: 600,
      alt: 'Leche entera Pascual en botella y en brik de 1 litro sobre la mesa del desayuno familiar'
    },
    {
      template: 'lineup', id: 'leche-hogar', family: 'Leche Alimentación', color: '#e4ecf6', ink: '#12305a',
      eyebrow: 'Botella de 1,5 litros · para el hogar', title: 'Leche Pascual para el hogar.',
      variants: [
        {name:'Leche entera · botella de 1,5 L', description:'Leche entera Pascual en botella de 1,5 litros, para el consumo en el hogar.', image:'assets/pascual/hogar-botella-entera.png', width:249, height:786, alt:'Botella de leche entera Pascual de 1,5 litros'},
        {name:'Leche semidesnatada · botella de 1,5 L', description:'Leche semidesnatada Pascual en botella de 1,5 litros, para el consumo en el hogar.', image:'assets/pascual/hogar-botella-semidesnatada.png', width:249, height:787, alt:'Botella de leche semidesnatada Pascual de 1,5 litros'},
        {name:'Leche desnatada · botella de 1,5 L', description:'Leche desnatada Pascual en botella de 1,5 litros, para el consumo en el hogar.', image:'assets/pascual/hogar-botella-desnatada.png', width:249, height:787, alt:'Botella de leche desnatada Pascual de 1,5 litros'}
      ]
    },
    {
      template: 'lineup', flip: true, id: 'leche-brik', family: 'Leche en brik', color: '#dde8f5', ink: '#12305a',
      eyebrow: 'Brik · alimentación y hogar', title: 'Leche en brik, para el día a día.',
      variants: [
        {name:'Leche entera · brik de 1 L', description:'Leche entera Pascual en brik de 1 litro, para el hogar.', image:'assets/pascual/brik-entera-1l.png?v=2', width:265, height:760, alt:'Brik de leche entera Pascual de 1 litro'},
        {name:'Leche semidesnatada · brik de 1 L', description:'Leche semidesnatada Pascual en brik de 1 litro, para el hogar.', image:'assets/pascual/brik-semidesnatada-1l.png?v=2', width:264, height:760, alt:'Brik de leche semidesnatada Pascual de 1 litro'},
        {name:'Leche desnatada · brik de 1 L', description:'Leche desnatada Pascual en brik de 1 litro, para el hogar.', image:'assets/pascual/brik-desnatada-1l.png?v=2', width:264, height:760, alt:'Brik de leche desnatada Pascual de 1 litro'},
        {name:'Leche entera · brik de 200 ml', description:'Formato pequeño de 200 ml, pensado para los niños.', image:'assets/pascual/brik-entera-200ml-ninos.png', width:226, height:447, alt:'Brik de leche entera Pascual de 200 ml, formato para niños'}
      ]
    },
    {
      template: 'lineup', id: 'sin-lactosa', family: 'Leche Sin Lactosa', color: '#ebe2f1', ink: '#44245e',
      eyebrow: 'Brik · sin lactosa para el hogar', title: 'Leche sin lactosa, en brik.',
      variants: [
        {name:'Sin lactosa entera · brik de 1 L', description:'Leche entera sin lactosa Pascual en brik de 1 litro, para el hogar.', image:'assets/pascual/sinlactosa-entera-1l.png?v=2', width:264, height:760, alt:'Brik de leche entera sin lactosa Pascual de 1 litro'},
        {name:'Sin lactosa semidesnatada · brik de 1 L', description:'Leche semidesnatada sin lactosa Pascual en brik de 1 litro, para el hogar.', image:'assets/pascual/sinlactosa-semidesnatada-1l.png?v=2', width:264, height:760, alt:'Brik de leche semidesnatada sin lactosa Pascual de 1 litro'},
        {name:'Sin lactosa desnatada · brik de 1 L', description:'Leche desnatada sin lactosa Pascual en brik de 1 litro, para el hogar.', image:'assets/pascual/sinlactosa-desnatada-1l.png?v=2', width:263, height:760, alt:'Brik de leche desnatada sin lactosa Pascual de 1 litro'},
        {name:'Sin lactosa semidesnatada · brik de 200 ml', description:'Formato pequeño de 200 ml de leche semidesnatada sin lactosa.', image:'assets/pascual/sinlactosa-semidesnatada-200ml.png?v=2', width:306, height:600, alt:'Brik de leche semidesnatada sin lactosa Pascual de 200 ml'}
      ]
    },
    {
      template: 'lineup', id: 'movit', family: 'Leche Movit', color: '#9f1650', ink: '#fff4f7', dark: true,
      virtudesTitulo: 'Nutrientes de Movit',
      virtudes: [
        {sym:'Ca', name:'Calcio', desc:'Huesos'}, {sym:'P', name:'Fósforo', desc:'Huesos'}, {sym:'Zn', name:'Zinc', desc:'Huesos'},
        {sym:'K', name:'Vitamina K', desc:'Huesos'}, {sym:'Pro', name:'Proteínas', desc:'Aumento masa muscular'}, {sym:'Mg', name:'Magnesio', desc:'Mantenimiento masa muscular'},
        {sym:'D', name:'Vitamina D', desc:'Mantenimiento masa muscular'}, {sym:'C', name:'Vitamina C', desc:'Formación normal de colágeno (cartílagos)'}, {sym:'Mn', name:'Manganeso', desc:'Tejido conectivo'}
      ],
      eyebrow: 'Con calcio · consumo en el hogar', title: 'Movit. «Mucho más que una leche con calcio.»',
      note: 'Según la marca, nutrientes para la movilidad integral. Leche para el desayuno y la alimentación diaria',
      variants: [
        {name:'Movit semidesnatada · brik de 1 L', description:'Leche semidesnatada Movit con calcio, para el consumo en el hogar.', image:'assets/pascual/movit-semidesnatada.png?v=2', width:308, height:900, alt:'Brik de leche Movit semidesnatada con calcio de 1 litro'},
        {name:'Movit desnatada · brik de 1 L', description:'Leche desnatada Movit con calcio, para el consumo en el hogar.', image:'assets/pascual/movit-desnatada.png?v=2', width:309, height:900, alt:'Brik de leche Movit desnatada con calcio de 1 litro'}
      ]
    },
    {
      template: 'lineup', id: 'batidos-vidrio', family: 'Batidos Pascual', fondos: ['assets/pascual/splash-vainilla.jpg','assets/pascual/splash-chocolate.jpg','assets/pascual/splash-rosa.jpg','assets/pascual/splash-chocolate.jpg'], color: '#f8efdb', ink: '#4a2a1a',
      eyebrow: 'Batidos para hostelería · vidrio', title: 'Batidos Pascual, un formato único para el canal Horeca.',
      variants: [
        {name:'Batido de vainilla · vidrio de 200 ml', description:'Batido Pascual Intense de vainilla en botella de vidrio, para hostelería.', image:'assets/pascual/batido-vidrio-vainilla.png', width:211, height:729, alt:'Botella de vidrio de batido Pascual Intense de vainilla'},
        {name:'Batido de chocolate · vidrio de 200 ml', description:'Batido Pascual Intense de chocolate en botella de vidrio. Con la fórmula mejorada, elaborado con leche semidesnatada: textura más cremosa y sabor más intenso.', image:'assets/pascual/batido-vidrio-chocolate.png', width:211, height:729, alt:'Botella de vidrio de batido Pascual Intense de chocolate'},
        {name:'Batido de fresa · vidrio de 200 ml', description:'Batido Pascual Intense de fresa en botella de vidrio, para hostelería.', image:'assets/pascual/batido-vidrio-fresa.png', width:212, height:730, alt:'Botella de vidrio de batido Pascual Intense de fresa'},
        {name:'ColaCao · vidrio de 195 cc', description:'Batido ColaCao en botella de vidrio, para hostelería. «Eso tan tuyo».', image:'assets/pascual/batido-vidrio-colacao.png', width:221, height:730, alt:'Botella de vidrio de batido ColaCao'}
      ]
    },
    {
      template: 'ambiente', id: 'batidos-brik-banner', family: 'Batidos en brik', label: 'Batidos', color: '#0a4296', ink: '#ffffff',
      image: 'assets/pascual/batidos-nuevos-productos.jpg', width: 2000, height: 1065,
      alt: 'Nuevos batidos Pascual sin azúcares añadidos ni edulcorantes: chocolate y fresa y plátano, con la vaca Pascual'
    },
    {
      template: 'lineup', id: 'batidos-brik', family: 'Batidos en brik', color: '#f5ead2', ink: '#4a2a1a',
      eyebrow: 'Brik de 200 ml y vaso · alimentación', title: 'Batidos en brik y en vaso, para llevar.',
      variants: [
        {name:'Batido de chocolate · brik de 200 ml', description:'Batido Pascual de chocolate en brik de 200 ml.', image:'assets/pascual/batido-brik-chocolate-200ml.png', width:225, height:440, alt:'Brik de batido Pascual de chocolate de 200 ml'},
        {name:'Batido de fresa y plátano · brik de 200 ml', description:'Batido Pascual de fresa y plátano en brik de 200 ml.', image:'assets/pascual/batido-brik-fresa-platano-200ml.png', width:223, height:439, alt:'Brik de batido Pascual de fresa y plátano de 200 ml'},
        {name:'ColaCao Shake · vaso', description:'Batido ColaCao Shake en vaso, listo para llevar.'}
      ]
    },
    {
      template: 'lineup', id: 'natas-mantequilla-hogar', family: 'Natas y mantequillas Pascual', color: '#e6eef7', ink: '#17305a',
      eyebrow: 'Formatos pequeños · nata y mantequilla', title: 'Nata y mantequilla, para el día a día.',
      variants: [
        {name:'Nata para montar · 500 ml', description:'Nata Pascual para montar, con un 35 % de materia grasa, en formato de 500 ml.', image:'assets/pascual/nata-montar-500ml.png?v=2', width:360, height:600, alt:'Brik de nata Pascual para montar de 500 ml'},
        {name:'Nata para cocinar · 500 ml', description:'Nata Pascual para cocinar, con un 18 % de materia grasa, en formato de 500 ml.', image:'assets/pascual/nata-cocinar-500ml.png?v=2', width:356, height:600, alt:'Brik de nata Pascual para cocinar de 500 ml'},
        {name:'Nata para cocinar · 200 ml', description:'Nata Pascual para cocinar, con un 18 % de materia grasa, en formato de 200 ml.', image:'assets/pascual/nata-cocinar-200ml.png', width:173, height:338, alt:'Brik de nata Pascual para cocinar de 200 ml'},
        {name:'Nata montada · spray · 250 g', description:'Nata montada azucarada Pascual en spray, lista para usar, en formato de 250 g.', image:'assets/pascual/nata-montada-spray.png', width:123, height:496, alt:'Spray de nata montada azucarada Pascual de 250 g'},
        {name:'Mantequilla en pastilla · 250 g', description:'Mantequilla Pascual en pastilla de 250 g.', image:'assets/pascual/mantequilla-pastilla-250g.png?v=2', width:510, height:288, alt:'Pastilla de mantequilla Pascual de 250 g'},
        {name:'Mantequilla en tarrina · sin sal', description:'Mantequilla Pascual en tarrina, sin sal.', image:'assets/pascual/mantequilla-tarrina-sin-sal.png', width:235, height:127, alt:'Tarrina de mantequilla Pascual sin sal'}
      ]
    },
    {
      template: 'lineup', id: 'natas', family: 'Natas y huevo Pascual', color: '#e6eef7', ink: '#17305a',
      eyebrow: 'Para repostería y cocina', title: 'Nata y huevo líquido, para montar y cocinar.',
      variants: [
        {name:'Nata repostera · 1 L · 38 % M.G.', description:'Nata UHT repostera de Pascual Profesional, con un 38 % de materia grasa, en formato de 1 litro (caja de 6). Para repostería y obradores: al tener más grasa, según la ficha del fabricante, monta mejor y es más estable.', image:'assets/pascual/nata-liquida-1l-38.png', width:175, height:503, alt:'Brik de nata especial repostería Pascual Profesional de 1 litro con un 38 por ciento de materia grasa'},
        {name:'Nata para montar · 1 L', description:'Nata Pascual para montar, con un 35 % de materia grasa, en formato de 1 litro.', image:'assets/pascual/nata-montar-1l.png?v=2', width:253, height:760, alt:'Brik de nata Pascual para montar de 1 litro'},
        {name:'Nata para cocinar · 1 L', description:'Nata Pascual para cocinar, con un 18 % de materia grasa, en formato de 1 litro.', image:'assets/pascual/nata-cocinar-1l.png', width:175, height:503, alt:'Brik de nata Pascual para cocinar de 1 litro'},
        {name:'Nata montada · spray · 500 g', description:'Nata montada azucarada Pascual en spray, lista para usar, en formato de 500 g.', image:'assets/pascual/nata-montada-spray-500g.png', width:186, height:886, alt:'Spray de nata montada azucarada Pascual de 500 g'},
        {name:'Huevo líquido pasteurizado · Hostelería', description:'Huevo líquido pasteurizado Pascual Hostelería, elaborado sólo con huevos y sin conservantes. Equivale a unos 20 huevos. Conservar en refrigeración entre 0 y 4 °C.', image:'assets/pascual/huevo-liquido.png', width:242, height:391, alt:'Brik de huevo líquido pasteurizado Pascual Hostelería'},
        {name:'Yema líquida pasteurizada · Hostelería', description:'Yema líquida pasteurizada Pascual Hostelería, elaborada sólo con huevos y sin conservantes. Equivale a unas 60 yemas de huevo. Conservar en refrigeración entre 0 y 4 °C.', image:'assets/pascual/huevo-yema-liquida.png', width:242, height:391, alt:'Brik de yema líquida pasteurizada Pascual Hostelería'},
        {name:'Clara líquida pasteurizada · Hostelería', description:'Clara líquida pasteurizada Pascual Hostelería, elaborada sólo con huevos y sin conservantes. Equivale a unas 30 claras de huevo. Conservar en refrigeración entre 0 y 4 °C.', image:'assets/pascual/huevo-clara-liquida.png', width:242, height:391, alt:'Brik de clara líquida pasteurizada Pascual Hostelería'}
      ]
    },
    {
      template: 'lineup', id: 'mantequillas', family: 'Mantequillas Pascual', color: '#f7ecc4', ink: '#5a4310',
      eyebrow: 'Pastilla, tarrina y porciones', title: 'Mantequilla, miel y mermelada.',
      variants: [
        {name:'Mantequilla en pastilla · 500 g', description:'Mantequilla Pascual en pastilla de 500 g.', image:'assets/pascual/mantequilla-pastilla-500g.png?v=2', width:521, height:337, alt:'Pastilla de mantequilla Pascual de 500 g'},
        {name:'Mantequilla Original en bloque · 5 kg', description:'Mantequilla Pascual Original en bloque de 5 kg, en caja.', image:'assets/pascual/mantequilla-bloque-5kg.png?v=2', width:1082, height:698, alt:'Caja de 5 kg de mantequilla Pascual Original en bloque'},
        {name:'Mantequilla micro · tarrina de 10 g', description:'Mantequilla Pascual Original en tarrina individual de 10 g. Caja de 280 unidades (2,8 kg).', image:'assets/pascual/mantequilla-micro-caja-tarrina.png', width:1000, height:766, alt:'Caja de 280 tarrinas de mantequilla Pascual y, delante, una tarrina individual de 10 g'},
        {name:'Miel de flores · porción de 15 g', description:'Porción individual de miel de flores Pascual Essential.', image:'assets/pascual/porcion-miel-flores-15g.png', width:413, height:248, alt:'Porción de miel de flores Pascual Essential de 15 g'},
        {name:'Mermelada de melocotón · porción de 25 g', description:'Porción individual de mermelada extra de melocotón Pascual Essential.', image:'assets/pascual/porcion-mermelada-melocoton-25g.png', width:410, height:248, alt:'Porción de mermelada de melocotón Pascual Essential de 25 g'},
        {name:'Mermelada de fresa · porción de 25 g', description:'Porción individual de mermelada extra de fresa Pascual Essential.', image:'assets/pascual/porcion-mermelada-fresa-25g.png', width:410, height:248, alt:'Porción de mermelada de fresa Pascual Essential de 25 g'}
      ]
    },
    {
      template: 'range', id: 'vivesoy', family: 'Vivesoy Barista', label: 'Baristas', color: '#e9eacb', ink: '#214b32',
      eyebrow: 'Nueva tendencia de consumo en HORECA', title: 'Baristas. Para tu barra.',
      description: 'El café con bebida vegetal o sin lactosa es la nueva tendencia de consumo en HORECA, y la barra tiene que estar preparada para servirlo. Vivesoy Barista, tres bebidas 100 % de cultivo en España (soja, avena y almendras), y la leche sin lactosa semidesnatada Barista de Pascual Profesional, que emulsiona mejor en el vaporizador de la cafetera que la leche sin lactosa normal.',
      products: [
        {name:'Barista Soja', duo:true, description:'Bebida de soja Vivesoy Barista.', image:'assets/pascual/vivesoy-barista-soja-jarra.png', width:939, height:856, alt:'Envase original Vivesoy Barista Soja de 1 litro y, a su lado, una jarra de espumar verde con el logo Vivesoy bebida de soja'},
        {name:'Barista Avena', duo:true, description:'Bebida de avena Vivesoy Barista.', image:'assets/pascual/vivesoy-barista-avena-jarra.png', width:935, height:856, alt:'Envase original Vivesoy Barista Avena de 1 litro y, a su lado, una jarra de espumar con el logo Vivesoy bebida de avena'},
        {name:'Barista Almendras', description:'Bebida de almendras sin azúcar Vivesoy Barista.', image:'assets/pascual/vivesoy-barista-almendras.png', width:151, height:422, alt:'Envase original Vivesoy Barista Almendras sin azúcar de 1 litro'},
        {name:'Sin lactosa Barista', duo:true, kicker:'Pascual Profesional', description:'Leche Pascual Profesional sin lactosa semidesnatada Barista, 1 L.', image:'assets/pascual/sinlactosa-barista-jarra.png', width:955, height:856, alt:'Brik de leche Pascual Profesional sin lactosa semidesnatada Barista de 1 litro y, a su lado, una jarra de espumar azul de Pascual leche sin lactosa semidesnatada'}
      ]
    },
    {
      template: 'lineup', id: 'vivesoy-bebidas', family: 'Vivesoy Bebidas', color: '#e9eacb', ink: '#214b32',
      eyebrow: 'Bebidas vegetales · alimentación', title: 'Vivesoy. Bebidas vegetales.',
      note: 'Bebida de soja, avena y almendra Vivesoy, también en formato de 200 ml.',
      variants: [
        {name:'Bebida de soja original · 1 L', description:'Bebida de soja Vivesoy original, receta mejorada, soja cultivada en España, en brik de 1 litro.', image:'assets/pascual/vivesoy-soja-original-1l.png', width:253, height:760, alt:'Brik de 1 litro de bebida de soja original Vivesoy'},
        {name:'Bebida de soja ligera sin azúcar · 1 L', description:'Bebida de soja Vivesoy ligera sin azúcar, 100 % cultivo local, en brik de 1 litro.', image:'assets/pascual/vivesoy-soja-sin-azucar-1l.png', width:261, height:760, alt:'Brik de 1 litro de bebida de soja ligera sin azúcar Vivesoy'},
        {name:'Bebida de soja sabor chocolate · 1 L', description:'Bebida de soja Vivesoy sabor chocolate, soja de origen España, en brik de 1 litro.', image:'assets/pascual/vivesoy-soja-chocolate-1l.png', width:261, height:760, alt:'Brik de 1 litro de bebida de soja sabor chocolate Vivesoy'},
        {name:'Bebida de avena original · 1 L', description:'Bebida de avena Vivesoy original, nueva fórmula de mejor sabor, 100 % cultivo local, en brik de 1 litro.', image:'assets/pascual/vivesoy-avena-original-1l.png', width:262, height:760, alt:'Brik de 1 litro de bebida de avena original Vivesoy'},
        {name:'Bebida de avena sin azúcar · 1 L', description:'Bebida de avena Vivesoy sin azúcar, 100 % cultivo local, en brik de 1 litro.', image:'assets/pascual/vivesoy-avena-sin-azucar-1l.png', width:263, height:760, alt:'Brik de 1 litro de bebida de avena sin azúcar Vivesoy'},
        {name:'Bebida de almendra original · 1 L', description:'Bebida de almendras Vivesoy original, 100 % cultivo local, en brik de 1 litro.', image:'assets/pascual/vivesoy-almendra-original-1l.png', width:261, height:760, alt:'Brik de 1 litro de bebida de almendras original Vivesoy'},
        {name:'Bebida de almendra sin azúcar · 1 L', description:'Bebida de almendras Vivesoy sin azúcar, 100 % cultivo local, en brik de 1 litro.', image:'assets/pascual/vivesoy-almendra-sin-azucar-1l.png', width:257, height:760, alt:'Brik de 1 litro de bebida de almendras sin azúcar Vivesoy'},
        {name:'Bebida de soja original · 200 ml', description:'Bebida de soja Vivesoy original en formato individual de 200 ml.', image:'assets/despensa/vivesoy-soja-superior-pack3.png', width:300, height:264, alt:'Pack de 3 briks pequeños de bebida de soja Vivesoy'}
      ]
    },
    {
      template: 'lineup', id: 'bifrutas', family: 'Bifrutas', color: '#ffd9b0', ink: '#6b2f0e',
      eyebrow: 'Sabor Original', title: 'Bifrutas. «El de siempre.»',
      note: 'En Tropical, Paraíso, Pacífico y Mediterráneo',
      variants: [
        {name:'Tropical · 330 ml', description:'Bifrutas Sabor Original Tropical, con vitaminas A, C y E, en brik de 330 ml.', image:'assets/pascual/bifrutas-tropical-330ml.png', width:216, height:508, alt:'Brik de Bifrutas Sabor Original Tropical de 330 ml'},
        {name:'Paraíso · 330 ml', description:'Bifrutas Sabor Original Paraíso, con vitaminas A, C y E, en brik de 330 ml.', image:'assets/pascual/bifrutas-paraiso-330ml.png', width:213, height:502, alt:'Brik de Bifrutas Sabor Original Paraíso de 330 ml'},
        {name:'Pacífico · 330 ml', description:'Bifrutas Sabor Original Pacífico, con vitaminas A, C y E, en brik de 330 ml.', image:'assets/pascual/bifrutas-pacifico-330ml.png', width:215, height:510, alt:'Brik de Bifrutas Sabor Original Pacífico de 330 ml'},
        {name:'Mediterráneo · 330 ml', description:'Bifrutas Sabor Original Mediterráneo, con vitaminas A, C y E, en brik de 330 ml.', image:'assets/pascual/bifrutas-mediterraneo-330ml.png', width:215, height:509, alt:'Brik de Bifrutas Sabor Original Mediterráneo de 330 ml'}
      ]
    },
    {
      template: 'lineup', id: 'bifrutas-hogar', family: 'Bifrutas', color: '#ffd9b0', ink: '#6b2f0e',
      eyebrow: 'Sabor Original', title: 'Bifrutas, en pack y en litro.',
      note: 'Packs de 3 briks de 330 ml, packs de 6 briks de 200 ml y brik de 1 litro',
      variants: [
        {name:'Tropical · pack de 6 × 200 ml', description:'Bifrutas Sabor Original Tropical, con vitaminas A, C y E, en pack de 6 briks de 200 ml.', image:'assets/pascual/bifrutas-tropical-pack6-200ml.png', width:700, height:516, alt:'Pack de 6 briks de Bifrutas Sabor Original Tropical de 200 ml'},
        {name:'Tropical · 1 L', description:'Bifrutas Sabor Original Tropical, con vitaminas A, C y E, en brik de 1 litro.', image:'assets/pascual/bifrutas-tropical-brik-grande.png', width:188, height:500, alt:'Brik de 1 litro de Bifrutas Sabor Original Tropical'},
        {name:'Mediterráneo · pack de 6 × 200 ml', description:'Bifrutas Sabor Original Mediterráneo, con vitaminas A, C y E, en pack de 6 briks de 200 ml.', image:'assets/pascual/bifrutas-mediterraneo-pack6-200ml.png', width:700, height:516, alt:'Pack de 6 briks de Bifrutas Sabor Original Mediterráneo de 200 ml'},
        {name:'Tropical · pack de 3 × 330 ml', description:'Bifrutas Sabor Original Tropical, con vitaminas A, C y E, en pack de 3 briks de 330 ml.', image:'assets/pascual/bifrutas-tropical-pack3-330ml.png', width:620, height:534, alt:'Pack de 3 briks de Bifrutas Tropical de 330 ml'},
        {name:'Paraíso · pack de 3 × 330 ml', description:'Bifrutas Sabor Original Paraíso, con vitaminas A, C y E, en pack de 3 briks de 330 ml.', image:'assets/pascual/bifrutas-paraiso-pack3-330ml.png', width:607, height:525, alt:'Pack de 3 briks de Bifrutas Paraíso de 330 ml'},
        {name:'Pacífico · pack de 3 × 330 ml', description:'Bifrutas Sabor Original Pacífico, con vitaminas A, C y E, en pack de 3 briks de 330 ml.', image:'assets/pascual/bifrutas-pacifico-pack3-330ml.png', width:613, height:532, alt:'Pack de 3 briks de Bifrutas Pacífico de 330 ml'},
        {name:'Mediterráneo · pack de 3 × 330 ml', description:'Bifrutas Sabor Original Mediterráneo, con vitaminas A, C y E, en pack de 3 briks de 330 ml.', image:'assets/pascual/bifrutas-mediterraneo-pack3-330ml.png', width:613, height:531, alt:'Pack de 3 briks de Bifrutas Mediterráneo de 330 ml'}
      ]
    },
    {
      template: 'ambiente', id: 'zumos-gama', family: 'Bebidas Pascual', label: 'Zumos Essential', color: '#ffcf7a', ink: '#512f1c',
      image: 'assets/pascual/zumos-essential-gama.png', width: 1226, height: 473,
      alt: 'La gama de zumos Pascual Essential en botella de vidrio'
    },
    {
      template: 'lineup', id: 'zumos', family: 'Bebidas Pascual', label: 'Zumos Essential', sinRotulo: true, color: '#ffcf7a', ink: '#512f1c',
      eyebrow: 'Zumos Essential · botella de vidrio', title: 'Essential. El zumo en su botella de vidrio.',
      note: 'Zumos Pascual Essential, «sin azúcar añadido», en botella de vidrio de 200 ml para hostelería. El ambiente es ilustrativo',
      variants: [
        {name:'Essential Naranja · 200 ml', description:'Zumo Pascual Essential de naranja, en botella de vidrio de 200 ml.', image:'assets/pascual/zumo-essential-naranja.png', width:900, height:675, alt:'Botella de vidrio de zumo Pascual Essential naranja con un vaso de zumo sobre la barra de un bar'},
        {name:'Essential Multifrutas ACE · 200 ml', description:'Zumo Pascual Essential multifrutas ACE, en botella de vidrio de 200 ml.', image:'assets/pascual/zumo-essential-multifrutas-ace.png', width:900, height:675, alt:'Botella de vidrio de zumo Pascual Essential multifrutas ace con un vaso de zumo sobre la barra de un bar'},
        {name:'Essential Uva · 200 ml', description:'Zumo Pascual Essential de uva, en botella de vidrio de 200 ml.', image:'assets/pascual/zumo-essential-uva.png', width:900, height:675, alt:'Botella de vidrio de zumo Pascual Essential uva con un vaso de zumo sobre la barra de un bar'},
        {name:'Essential Piña · 200 ml', description:'Zumo Pascual Essential de piña, en botella de vidrio de 200 ml.', image:'assets/pascual/zumo-essential-pina.png', width:900, height:675, alt:'Botella de vidrio de zumo Pascual Essential piña con un vaso de zumo sobre la barra de un bar'},
        {name:'Essential Melocotón · 200 ml', description:'Zumo Pascual Essential de melocotón, en botella de vidrio de 200 ml.', image:'assets/pascual/zumo-essential-melocoton.png', width:900, height:675, alt:'Botella de vidrio de zumo Pascual Essential melocotón con un vaso de zumo sobre la barra de un bar'},
        {name:'Essential Tomate · 200 ml', description:'Zumo Pascual Essential de tomate, en botella de vidrio de 200 ml.', image:'assets/pascual/zumo-essential-tomate.png', width:900, height:675, alt:'Botella de vidrio de zumo Pascual Essential tomate con un vaso de zumo sobre la barra de un bar'}
      ]
    },
    {
      template: 'hero', id: 'yogures-hosteleria', family: 'Yogures Pascual', label: 'Yogures', color: '#fbe8e6', ink: '#7a1218',
      eyebrow: 'Para el menú y la repostería', title: 'Yogures, para el menú y el obrador.',
      description: 'Yogures Pascual en pack de 4 × 120 g, en varios sabores: natural, natural azucarado, griego, fresa, limón, macedonia y más. Para el postre del menú del día, para el bizcocho de yogur o de limón y para las tartas que llevan yogur.',
      backword: 'YOGUR', bottom: 'Yogures varios · packs de 4 × 120 g',
      product: {name:'Yogures Pascual · packs de 4', image:'assets/pascual/yogures-bodegon-hosteleria-2.png', width:702, height:382, wide:true, alt:'Packs de cuatro yogures Pascual de fresa, limón, macedonia, natural, natural azucarado y griego'}
    },
    {
      template: 'lineup', id: 'yogures', family: 'Yogures Pascual', color: '#fbe8e6', ink: '#7a1218',
      eyebrow: 'Packs de 4 × 120 g y Yogikids de 80 g', title: 'Un yogur para cada sabor.',
      note: 'Yogikids: «La merienda, si es con yogur + fruta mejor.»',
      variants: [
        {name:'Yogur de fresa', description:'Yogur Pascual de fresa en pack de cuatro unidades.', image:'assets/pascual/yogur-pack-fresa.png', width:248, height:202, alt:'Pack de cuatro yogur de fresa de Pascual'},
        {name:'Yogur de limón', description:'Yogur Pascual con sabor a limón en pack de cuatro unidades.', image:'assets/pascual/yogur-pack-limon.png', width:249, height:204, alt:'Pack de cuatro yogur de limón de Pascual'},
        {name:'Yogur de plátano', description:'Yogur Pascual con sabor a plátano en pack de cuatro unidades.', image:'assets/pascual/yogur-pack-platano.png', width:248, height:202, alt:'Pack de cuatro yogur de plátano de Pascual'},
        {name:'Yogur de macedonia', description:'Yogur Pascual con sabor a macedonia en pack de cuatro unidades.', image:'assets/pascual/yogur-pack-macedonia.png', width:248, height:202, alt:'Pack de cuatro yogur de macedonia de Pascual'},
        {name:'Yogur de coco', description:'Yogur Pascual con sabor a coco en pack de cuatro unidades.', image:'assets/pascual/yogur-pack-coco.png', width:248, height:202, alt:'Pack de cuatro yogur de coco de Pascual'},
        {name:'Yogur de fresa y plátano', description:'Yogur Pascual con sabor a fresa y plátano en pack de cuatro unidades.', image:'assets/pascual/yogur-pack-fresa-platano.png', width:247, height:202, alt:'Pack de cuatro yogur de fresa y plátano de Pascual'},
        {name:'Yogur natural', description:'Yogur Pascual de sabor natural en pack de cuatro unidades.', image:'assets/pascual/yogur-pack-natural.png', width:248, height:203, alt:'Pack de cuatro yogur natural de Pascual'},
        {name:'Yogur natural azucarado', description:'Yogur Pascual natural con azúcar en pack de cuatro unidades.', image:'assets/pascual/yogur-pack-natural-azucarado.png', width:247, height:202, alt:'Pack de cuatro yogur natural azucarado de Pascual'},
        {name:'Yogur de arándanos', description:'Yogur Pascual con sabor a arándanos en pack de cuatro unidades.', image:'assets/pascual/yogur-pack-arandanos.png', width:248, height:202, alt:'Pack de cuatro yogur de arándanos de Pascual'},
        {name:'Yogur de vainilla', description:'Yogur Pascual con sabor a vainilla en pack de cuatro unidades.', image:'assets/pascual/yogur-pack-vainilla.png', width:248, height:202, alt:'Pack de cuatro yogur de vainilla de Pascual'},
        {name:'Yogur desnatado con fresa', description:'Yogur Pascual desnatado con sabor a fresa en pack de cuatro unidades.', image:'assets/pascual/yogur-pack-desnatado-fresa.png', width:295, height:241, alt:'Pack de cuatro yogur desnatado con fresa de Pascual'},
        {name:'Yogur desnatado con macedonia', description:'Yogur Pascual desnatado con sabor a macedonia en pack de cuatro unidades.', image:'assets/pascual/yogur-pack-desnatado-macedonia.png', width:295, height:242, alt:'Pack de cuatro yogur desnatado con macedonia de Pascual'},
        {name:'Yogur griego natural azucarado', description:'Yogur Pascual estilo griego, de sabor natural azucarado, en pack de cuatro unidades.', image:'assets/pascual/yogur-pack-griego-natural-azucarado.png', width:248, height:202, alt:'Pack de cuatro yogur griego natural azucarado de Pascual'},
        {name:'Yogikids de fresa · 80 g', description:'Yogikids de fresa, formato individual de 80 g.', image:'assets/pascual/yogikids-fresa.png', width:430, height:695, alt:'Envase individual Yogikids de Pascual, sabor fresa'},
        {name:'Yogikids de fresa y plátano · 80 g', description:'Yogikids de fresa y plátano, formato individual de 80 g.', image:'assets/pascual/yogikids-fresa-platano.png', width:431, height:697, alt:'Envase individual Yogikids de Pascual, sabor fresa y plátano'},
        {name:'Yogikids de macedonia · 80 g', description:'Yogikids de macedonia, yogur con fruta en puré, formato individual de 80 g.', image:'assets/pascual/yogikids-macedonia.png?v=2', width:428, height:694, alt:'Envase individual Yogikids de Pascual, sabor macedonia'}
      ]
    },
    {
      template: 'lineup', id: 'flan-natillas', family: 'Postres Pascual', color: '#f3e3c0', ink: '#4a2a1b',
      eyebrow: 'Postres de cuchara', title: 'Flan y natillas, a cucharadas.',
      variants: [
        {name:'Flan de huevo · pack de 4 × 100 g', description:'Postre Pascual de flan de huevo, presentado en cuatro unidades individuales.', image:'assets/pascual/flan-huevo.png', width:391, height:533, alt:'Flan de huevo Pascual, imagen de la gama'},
        {name:'Natillas de vainilla · 120 g', description:'Natillas Pascual de vainilla en vaso individual.', image:'assets/pascual/natillas-vainilla.png', width:699, height:616, alt:'Vaso de natillas de vainilla Pascual'},
        {name:'Natillas de chocolate · 120 g', description:'Natillas Pascual de chocolate en vaso individual.', image:'assets/pascual/natillas-chocolate.png', width:700, height:615, alt:'Vaso de natillas de chocolate Pascual'}
      ]
    }
  ]
});
