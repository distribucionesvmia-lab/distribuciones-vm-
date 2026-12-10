/* Refrigerados: 8 bloques por marca y uso. Los artículos salen de las listas del ERP (campo cod = código de artículo). */
(() => {
  'use strict';
  const X = 'assets/refrigerados/extra/';
  const B = 'assets/refrigerados/bloques/';
  const blocks = [
    { id:'navidul', n:'01', chip:'Navidul', kicker:'Grupo Campofrío · Hostelería', title:'Navidul',
      lead:'Piezas enteras de jamón, formatos grandes y jamón de gran rendimiento, para hostelería.',
      media:[{src:B+'navidul-es-jamon.png', w:968, h:948, alt:'Navidul. All you need… es jamón', cls:'rf-m-hero'}] },
    { id:'navidul-alimentacion', n:'02', chip:'Navidul alimentación', kicker:'Grupo Campofrío · Alimentación', title:'Navidul alimentación',
      lead:'Sobres y formatos pequeños de embutido y jamón curado, para alimentación.',
      media:[{src:X+'navidul_jamones-chorizos-salchichones-y-lotes.png', w:720, h:720, alt:'Jamón curado loncheado Navidul', cls:'rf-m-hero'}] },
    { id:'campofrio', n:'03', chip:'Campofrío', kicker:'Grupo Campofrío', title:'Campofrío',
      lead:'Piezas de fiambre y paleta, y formatos de medio kilo y de 3 kg para hostelería; y sobres para alimentación.', leadH:'Piezas de fiambre y paleta, y formatos de medio kilo y de 3 kg para hostelería.', leadA:'Sobres y formatos pequeños de fiambre de Campofrío, para la nevera de casa.',
      media:[
        {src:B+'campofrio-embutidos.png', w:1000, h:667, alt:'Plato de embutidos y sándwiches', cls:'rf-m-big'},
        {src:B+'campofrio-ensalada.png', w:624, h:413, alt:'Ensalada de pasta con fiambre'},
        {src:B+'campofrio-tostada.png', w:624, h:413, alt:'Tostada con tomate y fiambre'},
        {src:B+'campofrio-tortilla.png', w:624, h:413, alt:'Tortilla rellena de fiambre'},
        {src:B+'campofrio-cuchara.png', w:550, h:550, alt:'Cuchara con fruta'}
      ], mosaic:true,
      mediaA:[{src:B+'campofrio-alimentacion.png?v=2', w:1516, h:396, alt:'Campofrío en sobre: chopped pork, chopped cocido en lata, jamón cocido, mortadela clásica, mortadela con aceitunas y pechuga de pavo', cls:'rf-m-hero rf-m-cut'}] },
    { id:'revilla', n:'04', chip:'Revilla', kicker:'Grupo Campofrío', title:'Revilla',
      lead:'Chorizo y salchichón tradicionales por kilo para hostelería, y sobres de chorizo, salami y salchichón para alimentación.', leadH:'Chorizo y salchichón tradicionales por kilo, para hostelería.', leadA:'Sobres de chorizo, salami y salchichón en lonchas.',
      logo:{src:X+'revilla-logo.png', w:476, h:225, alt:'Revilla'},
      media:[{src:X+'revilla_salchichon-chorizo-torreznos-y-salami.png', w:720, h:720, alt:'Embutidos Revilla', cls:'rf-m-hero'}],
      mediaH:[{src:B+'revilla-hosteleria.png', w:551, h:532, alt:'Revilla para hostelería: chorizo Tradición Extra y salchichón Cumbre Real en pieza, y torrezno de Soria', cls:'rf-m-hero rf-m-cut'}] },
    { id:'smart-solutions', n:'05', chip:'Smart Solutions · preparados', kicker:'Alimentos preparados', title:'Smart Solutions',
      lead:'Platos preparados listos para la cocina: callos, ensaladilla, tortilla, fuet, casquería cocida y torrezno.',
      media:[
        {src:B+'smart-solutions-logo.png', w:700, h:700, alt:'Campofrío Smart Solutions', cls:'rf-m-logo'},
        {src:B+'smart-canapes.png', w:600, h:400, alt:'Canapés sobre pizarra', cls:'rf-m-wide'},
        {src:B+'smart-club-sandwich.png', w:370, h:277, alt:'Sándwiches club y bikini'},
        {src:B+'smart-mousse-foie.png', w:512, h:384, alt:'Mousse de foie de pato Aoste'}
      ], mosaic:true },
    { id:'salchichas', n:'06', chip:'Salchichas', kicker:'Campofrío · Oscar Mayer · El Pozo', title:'Salchichas',
      lead:'Salchichas Frankfurt, cocktail y Jumbo.',
      media:[{src:X+'oscar-mayer_salchichas-jumbo-y-bacon-en-lonchas.png', w:720, h:720, alt:'Salchichas Jumbo Oscar Mayer', cls:'rf-m-hero'}],
      mediaH:[{src:B+'salchichas-hosteleria.png', w:1256, h:346, alt:'Salchichas para hostelería: cocktail y hot dog de 1 kg, y bacon', cls:'rf-m-hero rf-m-cut'}],
      mediaA:[{src:B+'salchichas-alimentacion.png', w:695, h:432, alt:'Salchichas Jumbo de Oscar Mayer y Frankfurt de Campofrío', cls:'rf-m-hero rf-m-cut'}] },
    { id:'quesos', n:'07', chip:'Quesos', kicker:'Reny Picot', title:'Quesos',
      lead:'Queso para untar, queso de Burgos, mozzarella, rallados y lonchas. Y, de Reny Picot, natillas y chocolate a la taza.',
      leadH:'Queso para untar en cubos de 2 y 5 kg, queso de Burgos en brik de 1 kg y queso rallado en hilo, para hostelería.', leadA:'Queso de Burgos, lonchas, rallados, mozzarella y Tranchetes. Y, de Reny Picot, natillas y chocolate a la taza.',
      media:[
        {src:B+'reny-picot-logo.png', w:212, h:62, alt:'Reny Picot', cls:'rf-m-brand'},
        {src:B+'reny-picot-bodegon.png', w:1256, h:610, alt:'Reny Picot de hostelería: queso crema para untar en cubos de 2 y 5 kg, queso fresco de 1 kg, queso de Burgos en pack de 4, queso rallado, natillas de vainilla y chocolate a la taza', cls:'rf-m-hero rf-m-cut'}
      ],
      mediaA:[
        {src:B+'reny-picot-logo.png', w:212, h:62, alt:'Reny Picot', cls:'rf-m-brand'},
        {src:B+'reny-picot-bodegon-alimentacion.png', w:1256, h:359, alt:'Reny Picot de alimentación: queso de Burgos en pack de 4, queso en lonchas, queso rallado en hilo, mozzarella, Tranchetes, natillas de vainilla y chocolate a la taza', cls:'rf-m-hero rf-m-cut'}
      ] },
    { id:'pozo', n:'08', chip:'El Pozo', kicker:'El Pozo', title:'El Pozo',
      lead:'Bacon, paleta, taquitos de jamón y salchichas para hostelería, y jamón en formato sobre para alimentación.', leadH:'Bacon, paleta, taquitos de jamón y salchichas para hostelería.', leadA:'Jamón curado, jamón cocido y taquitos en formatos pequeños.',
      media:[
        {src:B+'elpozo-logo.png', w:520, h:218, alt:'El Pozo', cls:'rf-m-brand'},
        {src:X+'elpozo_bacon-paleta-taquitos-y-salchichas.png', w:720, h:720, alt:'Productos El Pozo', cls:'rf-m-hero'}
      ],
      mediaH:[
        {src:B+'elpozo-logo.png', w:520, h:218, alt:'El Pozo', cls:'rf-m-brand'},
        {src:B+'elpozo-hosteleria.png', w:1256, h:372, alt:'El Pozo para hostelería: bacon en pieza, paleta sándwich de 4 kg, taquitos de jamón de 500 g y salchichas hot dog', cls:'rf-m-hero rf-m-cut'}
      ],
      mediaA:[
        {src:B+'elpozo-logo.png', w:520, h:218, alt:'El Pozo', cls:'rf-m-brand'},
        {src:B+'elpozo-alimentacion.png', w:1256, h:424, alt:'El Pozo en sobre: jamón curado, jamón cocido, taquitos de jamón y bacon', cls:'rf-m-hero rf-m-cut'}
      ] }
  ];
  const products = [
    {group:'Navidul',brand:'Navidul',name:'Chorizo cular ibérico · kg',blk:'navidul',uso:'h',cod:'26009',peek:'assets/refrigerados/extra/navidul_chorizo-cular-iberico.png',pw:391,ph:255,peekAlt:'Chorizo cular ibérico de Navidul, pieza entera con unas lonchas cortadas'},
    {group:'Navidul',brand:'Navidul',name:'Centro gran rendimiento · kg',blk:'navidul',uso:'h',cod:'26007',peek:'assets/refrigerados/extra/navidul_centro-gran-rendimiento.png',pw:218,ph:335,peekAlt:'Centro de jamón curado Gran Rendimiento de Navidul, pieza con su etiqueta'},
    {group:'Navidul',brand:'Navidul',name:'Jamón 4 Estaciones Reserva · pieza',blk:'navidul',uso:'h',cod:'26129',peek:'assets/refrigerados/extra/navidul_jamon-4-estaciones-reserva.png',pw:192,ph:557,peekAlt:'Jamón curado Reserva Cuatro Estaciones de Navidul, pieza entera con su etiqueta'},
    {group:'Navidul',brand:'Navidul',name:'Jamón asado ahumado · kg',blk:'navidul',uso:'h',cod:'26106',peek:'assets/refrigerados/extra/navidul_jamon-asado-ahumado.png',pw:213,ph:505,peekAlt:'Jamón asado ahumado natural al horno de Navidul, pieza entera con su etiqueta'},
    {group:'Navidul',brand:'Navidul',name:'Jamón cebo ibérico · pieza de 7,5-8 kg',blk:'navidul',uso:'h',cod:'26027',peek:'assets/refrigerados/extra/navidul_jamon-cebo-iberico.png',pw:192,ph:566,peekAlt:'Jamón de cebo ibérico 50 % raza ibérica de Navidul, pieza entera con su etiqueta'},
    {group:'Navidul',brand:'Navidul',name:'Lonchas de jamón curado · 500 g',blk:'navidul',uso:'h',cod:'26008',peek:'assets/refrigerados/extra/navidul_jamon-curado-500-horeca.png',pw:604,ph:900,peekAlt:'Lonchas de jamón curado de Navidul para hostelería, envase de 500 g con 26 lonchas'},
    {group:'Navidul',brand:'Navidul',name:'Salchichón cular ibérico · kg',blk:'navidul',uso:'h',cod:'26010',peek:'assets/refrigerados/extra/navidul_salchichon-cular-iberico.png',pw:159,ph:752,peekAlt:'Salchichón cular ibérico Gran Selección de Navidul, pieza entera con su etiqueta'},
    {id:'lote-jamon-navidul',group:'Navidul',brand:'Navidul',name:'Lote jamón Navidul Gran Selección · 7,5 kg + chorizo + vino',blk:'navidul',uso:'h',peek:'assets/refrigerados/extra/navidul_lote-sencillamente-bueno.png?v=2',pw:775,ph:603,peekAlt:'Lote de Navidad Navidul: jamón Gran Selección, chorizo ibérico y vino de Rioja en estuche'},
    {id:'lote-embutidos-navidul',group:'Navidul',brand:'Navidul',name:'Lote embutidos Gran Selección · ibéricos y pizarra',blk:'navidul',uso:'h',peek:'assets/refrigerados/extra/navidul_lote-irresistiblemente-bueno.png?v=2',pw:900,ph:786,peekAlt:'Lote de Navidad Navidul de embutidos Gran Selección: caja negra con chorizo, salchichón y cabecero ibéricos y una pizarra'},
    {group:'Navidul alimentación',brand:'Navidul',name:'Chorizo ibérico · 40 g',blk:'navidul-alimentacion',uso:'a',cod:'26050',peek:'assets/refrigerados/extra/navidul_chorizo-iberico-40g.png',pw:305,ph:549,peekAlt:'Chorizo ibérico Gran Selección de Navidul en lonchas, sobre de 40 g'},
    {group:'Navidul alimentación',brand:'Navidul',name:'Lomo embuchado · 40 g',blk:'navidul-alimentacion',uso:'a',cod:'26317',peek:'assets/refrigerados/extra/navidul_lomo-embuchado-40g.png',pw:305,ph:549,peekAlt:'Caña de lomo clásico de Navidul en lonchas, sobre de 40 g'},
    {group:'Navidul alimentación',brand:'Navidul',name:'Jamón curado · 45 g',blk:'navidul-alimentacion',uso:'a',cod:'26300',peek:'assets/refrigerados/extra/navidul_jamon-curado-45g.png',pw:197,ph:388,peekAlt:'Jamón curado bodega de Navidul en lonchas, sobre de 45 g'},
    {group:'Navidul alimentación',brand:'Navidul',name:'Salchichón ibérico · 40 g',blk:'navidul-alimentacion',uso:'a',cod:'26051',peek:'assets/refrigerados/extra/navidul_salchichon-iberico-40g.png',pw:305,ph:549,peekAlt:'Salchichón ibérico Gran Selección de Navidul en lonchas, sobre de 40 g'},
    {group:'Navidul alimentación',brand:'Navidul',name:'Lonchas de queso semicurado · 100 g',blk:'navidul-alimentacion',uso:'a',cod:'26148',peek:'assets/refrigerados/extra/navidul_queso-semicurado-100.png',pw:420,ph:639,peekAlt:'Lonchas de queso semicurado Navidul, envase de 100 g'},
    {group:'Navidul alimentación',brand:'Navidul',name:'Taquitos de jamón · 100 g',blk:'navidul-alimentacion',uso:'a',cod:'26094',peek:'assets/refrigerados/extra/navidul_taquitos-jamon.png',pw:480,ph:436,peekAlt:'Taquitos de jamón curado Navidul, envase de dos barquetas'},
    {group:'Campofrío',brand:'Campofrío',name:'Jamón cocido 11×11 · pieza de 4 kg',blk:'campofrio',uso:'h',cod:'26119',peek:'assets/refrigerados/extra/campofrio_jamon-cocido-11x11-4kg.png',pw:181,ph:511,peekAlt:'Jamón cocido Todo Sabor 11×11 de Campofrío, pieza de 4 kg'},
    {group:'Campofrío',brand:'Campofrío',name:'Bacon costilla al vacío · kg',blk:'campofrio',uso:'h',cod:'26120',peek:'assets/refrigerados/extra/campofrio_bacon-costilla-kg.png',pw:749,ph:348,peekAlt:'Bacon costilla de Campofrío, pieza envasada al vacío'},
    {group:'Campofrío',brand:'Campofrío',name:'Bacon práctico · kg',blk:'campofrio',uso:'h',cod:'26095',peek:'assets/refrigerados/extra/campofrio_bacon-practico-kg.png',pw:716,ph:326,peekAlt:'Bacon práctico de Campofrío, pieza envasada al vacío'},
    {group:'Campofrío',brand:'Campofrío',name:'Fiambre de lomo adobado · kg',blk:'campofrio',uso:'h',cod:'26105',peek:'assets/refrigerados/extra/campofrio_lomo-adobado-kg.png',pw:631,ph:285,peekAlt:'Lomo adobado de Campofrío, pieza envasada al vacío'},
    {group:'Campofrío',brand:'Campofrío',name:'Fiambre de paleta · kg',blk:'campofrio',uso:'h',cod:'26109',peek:'assets/refrigerados/extra/campofrio_paleta-sandwich-kg.png',pw:203,ph:544,peekAlt:'Fiambre de paleta cocida Sandwich de Campofrío, pieza entera con su red'},
    {group:'Campofrío',brand:'Campofrío',name:'Lonchas de paleta cocida · 500 g',blk:'campofrio',uso:'h',cod:'26013',peek:'assets/refrigerados/extra/campofrio_paleta-cocida-500g.png',pw:480,ph:393,peekAlt:'Lonchas de paleta cocida de Campofrío, envase de 500 g'},
    {group:'Campofrío',brand:'Campofrío',name:'Medallón de pato · 1,2 kg',blk:'campofrio',uso:'h',cod:'26117',peek:'assets/refrigerados/extra/campofrio_medallon-pato-mousse.png',pw:226,ph:585,peekAlt:'Mousse de foie de pato Aoste, medallón envasado'},
    {group:'Campofrío',brand:'Campofrío',name:'Pechuga de pavo · kg',blk:'campofrio',uso:'h',cod:'26111',peek:'assets/refrigerados/extra/campofrio_pechuga-pavo-kg.png',pw:362,ph:398,peekAlt:'Pechuga de pavo La Original Pavofrío de Campofrío, pieza envasada, baja en grasa'},
    {group:'Campofrío',brand:'Campofrío',name:'Queso en barra para sándwich · 3,3 kg',blk:'campofrio',uso:'h',cod:'26203',peek:'assets/refrigerados/extra/campofrio_queso-barra-sandwich-3-3kg.png',pw:747,ph:395,peekAlt:'Barra Sandwicrem de Campofrío Smart Solutions, pieza de 3,3 kg'},
    {group:'Campofrío',brand:'Campofrío',name:'Queso edam en lonchas · 1 kg',blk:'campofrio',uso:'h',cod:'26200',peek:'assets/refrigerados/extra/campofrio_queso-edam-lonchas-1kg.png',pw:581,ph:401,peekAlt:'Lonchas de queso edam de Campofrío, envase de 1 kg'},
    {group:'Campofrío',brand:'Campofrío',name:'Queso en lonchas para sándwich · 1 kg',blk:'campofrio',uso:'h',cod:'26201',peek:'assets/refrigerados/extra/campofrio_queso-lonchas-sandwich-1kg.png',pw:811,ph:540,peekAlt:'Lonchas de queso sandwich edam de Campofrío, envase de 1 kg'},
    {group:'Campofrío',brand:'Campofrío',name:'Chopped en lonchas · 95 g',blk:'campofrio',uso:'a',cod:'26307',peek:'assets/refrigerados/extra/campofrio_chopped-95g.png',pw:348,ph:524,peekAlt:'Chopped pork de Campofrío en lonchas, envase de 95 g'},
    {group:'Campofrío',brand:'Campofrío',name:'Chopped de cerdo cocido en lata, en lonchas · 80 g',blk:'campofrio',uso:'a',peek:'assets/refrigerados/extra/campofrio_chopped-80g.png',pw:352,ph:523,peekAlt:'Chopped cocido en lata de Campofrío en lonchas, envase de 80 g',venta:'Descubre el nuevo Chopped cocido en lata. Con 85 % de carne. Cocido en lata para mantener todo su sabor y jugosidad, potenciando el aroma.',ing:'Carne de cerdo (79 %), agua, carne de vacuno (6 %), almidón de maíz, sal, azúcar, estabilizantes (E-451, E-452), antioxidante (E-316), conservador (E-250) y aromas. Puede contener trazas de proteína de soja.'},
    {group:'Campofrío',brand:'Campofrío',name:'Jamón cocido · 75 g',blk:'campofrio',uso:'a',cod:'260541',peek:'assets/refrigerados/extra/campofrio_jamon-cocido-75g.png',pw:298,ph:413,peekAlt:'Jamón cocido de Campofrío en lonchas, envase de 75 g'},
    {group:'Campofrío',brand:'Campofrío',name:'Mortadela clásica · 95 g',blk:'campofrio',uso:'a',cod:'26055',peek:'assets/refrigerados/extra/campofrio_mortadela-clasica-95g.png',pw:348,ph:524,peekAlt:'Mortadela clásica de Campofrío en lonchas, envase de 95 g'},
    {group:'Campofrío',brand:'Campofrío',name:'Mortadela con aceitunas',blk:'campofrio',uso:'a',cod:'26056',peek:'assets/refrigerados/extra/campofrio_mortadela-aceitunas-95g.png',pw:348,ph:524,peekAlt:'Mortadela con aceitunas de Campofrío en lonchas, envase de 95 g'},
    {group:'Campofrío',brand:'Campofrío',name:'Pechuga de pavo · 70 g',blk:'campofrio',uso:'a',cod:'26309',peek:'assets/refrigerados/extra/campofrio_pechuga-pavo-70g.png',pw:345,ph:366,peekAlt:'Fiambre de pechuga de pavo de Campofrío en lonchas, envase de 70 g'},
    {group:'Revilla',brand:'Revilla',name:'Chorizo tradicional · kg',blk:'revilla',uso:'h',cod:'26023',peek:'assets/refrigerados/extra/revilla_chorizo-tradicion-extra.png',pw:141,ph:699,peekAlt:'Chorizo Tradición Extra de Revilla, pieza envuelta con su etiqueta'},
    {group:'Revilla',brand:'Revilla',name:'Salchichón Cumbre · kg',blk:'revilla',uso:'h',cod:'26022',peek:'assets/refrigerados/extra/campofrio_salchichon-cumbre-real.png',pw:146,ph:728,peekAlt:'Salchichón Cumbre Real de Los Curados de Campofrío, pieza entera con su etiqueta'},
    {group:'Revilla',brand:'Revilla',name:'Chorizo · 65 g',blk:'revilla',uso:'a',cod:'26304',peek:'assets/refrigerados/extra/revilla_chorizo-selecto-65g.png',pw:399,ph:600,peekAlt:'Chorizo selecto de Revilla en lonchas, sobre de 65 g'},
    {group:'Revilla',brand:'Revilla',name:'Chorizo Pamplona · 65 g',blk:'revilla',uso:'a',cod:'260651',peek:'assets/refrigerados/extra/revilla_chorizo-pamplona-65g.png',pw:399,ph:600,peekAlt:'Chorizo Pamplona de Revilla en lonchas, sobre de 65 g'},
    {group:'Revilla',brand:'Revilla',name:'Salami · 65 g',blk:'revilla',uso:'a',cod:'263051',peek:'assets/refrigerados/extra/revilla_salami-65g.png',pw:399,ph:600,peekAlt:'Salami extra de Revilla en lonchas, sobre de 65 g'},
    {group:'Revilla',brand:'Revilla',name:'Salchichón · 65 g',blk:'revilla',uso:'a',cod:'26303',peek:'assets/refrigerados/extra/revilla_salchichon-65g.png',pw:348,ph:479,peekAlt:'Salchichón extra de Revilla en lonchas, sobre de 65 g'},
    {group:'Smart Solutions',brand:'Rogusa',name:'Callos a la madrileña · 2,5 kg',blk:'smart-solutions',uso:'',cod:'14001',plato:'callos a la madrileña con garbanzos, servidos en cazuela de barro.',image:'assets/refrigerados/extra/rogusa_plato-callos.png',w:674,h:549,alt:'Plato de callos a la madrileña',cap:'Sugerencia de plato. Imagen de Rogusa, no del envase de 2,5 kg',peek:'assets/refrigerados/extra/rogusa_callos-2-5kg.png',pw:816,ph:863,peekAlt:'Callos de ternera preparados de Rogusa, envase de 2,5 kg'},
    {group:'Smart Solutions',brand:'Campofrío',name:'Ensaladilla rusa · 2 kg',blk:'smart-solutions',uso:'',cod:'26118',peek:'assets/refrigerados/extra/campofrio_ensaladilla-rusa-2kg.png',pw:645,ph:518,peekAlt:'Ensaladilla rusa de Campofrío Smart Solutions, bandeja de 2 kg'},
    {group:'Smart Solutions',brand:'Campofrío',name:'Fuet en lonchas · 500 g',blk:'smart-solutions',uso:'',cod:'26122',peek:'assets/refrigerados/extra/campofrio_fuet-lonchas-500g.png',pw:618,ph:372,peekAlt:'Fuet extra en lonchas de Campofrío, bandeja de 500 g'},
    {group:'Smart Solutions',brand:'Campofrío',name:'Tortilla de patata con cebolla · 500 g',blk:'smart-solutions',uso:'',cod:'261181',image:'assets/refrigerados/extra/campofrio_tortilla-patata-cebolla-500g.png',w:720,h:731,alt:'Tortilla de patata con cebolla Campofrío'},
    {group:'Smart Solutions',brand:'Coenyco',name:'Morros cocidos · 500 g',blk:'smart-solutions',uso:'',cod:'5003',plato:'morro en salsa, o con garbanzos, en cazuela de barro.',image:'assets/refrigerados/extra/coenyco_morro-de-cerdo-cocido-500g.png',w:703,h:703,alt:'Morro de cerdo cocido Coenyco'},
    {group:'Smart Solutions',brand:'Coenyco',name:'Orejas cocidas · 1 kg',blk:'smart-solutions',uso:'',cod:'5001',plato:'oreja a la plancha con pimentón, o en salsa, para raciones y tapas.',image:'assets/refrigerados/extra/coenyco_oreja-de-cerdo-cocida-1kg.png',w:720,h:720,alt:'Oreja de cerdo cocida Coenyco, 1 kg'},
    {group:'Smart Solutions',brand:'Coenyco',name:'Orejas cocidas · 500 g',blk:'smart-solutions',uso:'',cod:'5002',plato:'oreja a la plancha con pimentón, o en salsa, para raciones y tapas.',image:'assets/refrigerados/extra/coenyco_oreja-de-cerdo-cocida-500g.png',w:720,h:720,alt:'Oreja de cerdo cocida Coenyco, 500 g'},
    {group:'Smart Solutions',brand:'Coenyco',name:'Rabo de cerdo · 500 g',blk:'smart-solutions',uso:'',cod:'5011',plato:'rabo de cerdo guisado, en cazuela de barro.',image:'assets/refrigerados/extra/coenyco_rabo-de-cerdo-cocido-500g.png',w:687,h:687,alt:'Rabo de cerdo cocido Coenyco'},
    {group:'Smart Solutions',brand:'Revilla',name:'Torrezno de Soria · bandeja de 1,3 kg',blk:'smart-solutions',uso:'',cod:'260235',peek:'assets/refrigerados/extra/revilla_torrezno-de-soria-1-3kg.png',pw:528,ph:725,peekAlt:'Bandeja de 1,3 kg de Torrezno de Soria precocinado de Revilla'},
    {group:'Salchichas',brand:'Campofrío',name:'Salchichas Frankfurt · pack de 4 × 140 g',blk:'salchichas',uso:'',cod:'26084',image:'assets/refrigerados/extra/campofrio_salchichas-frankfurt-4x140g.png',w:720,h:720,alt:'Salchichas Frankfurt La Original de Campofrío, pack de 4 sobres de 140 g'},
    {group:'Salchichas',brand:'El Pozo',name:'Salchichas cocktail · 1 kg',blk:'salchichas,pozo',uso:'h',cod:'20120',image:'assets/refrigerados/extra/elpozo_salchichas-cocktail-1kg.png',w:634,h:625,alt:'Salchichas cocktail Almirez de ElPozo, bolsa de 1 kg (100 unidades)'},
    {group:'Salchichas',brand:'Oscar Mayer',name:'Salchichas Jumbo · 350 g',blk:'salchichas',uso:'',cod:'26121',image:'assets/refrigerados/extra/oscar-mayer_salchichas-jumbo-y-bacon-en-lonchas.png',w:720,h:720,alt:'Salchichas Jumbo Oscar Mayer'},
    {group:'Quesos',brand:'Reny Picot',name:'Queso de Burgos · brik de 1 kg',blk:'quesos',uso:'',cod:'17050',image:'assets/refrigerados/extra/reny-picot_queso-fresco-1kg.png',w:357,h:238,alt:'Queso fresco Reny Picot, brik de 1.000 g'},
    {group:'Quesos',brand:'Reny Picot',name:'Queso de Burgos · 4 × 62,5 g',blk:'quesos',uso:'',cod:'17002',image:'assets/refrigerados/extra/reny-picot_queso-burgos-4x62-5g.png',w:441,h:309,alt:'Queso de Burgos Reny Picot, pack de 4 unidades de 62,5 g'},
    {group:'Quesos',brand:'Reny Picot',name:'Queso en lonchas · 8 unidades',blk:'quesos',uso:'',cod:'17080',image:'assets/refrigerados/extra/reny-picot_queso-en-lonchas.png',w:720,h:720,alt:'Queso en lonchas Reny Picot'},
    {group:'Quesos',brand:'Reny Picot',name:'Emmental rallado · 60 g',blk:'quesos',uso:'',cod:'17005',image:'assets/refrigerados/extra/reny-picot_quesos-rallados.png',w:720,h:720,alt:'Quesos rallados Reny Picot'},
    {group:'Quesos',brand:'Reny Picot',name:'Queso rallado en polvo · 100 g',blk:'quesos',uso:'',cod:'17006',image:'assets/refrigerados/extra/reny-picot_quesos-rallados.png',w:720,h:720,alt:'Quesos rallados Reny Picot'},
    {group:'Quesos',brand:'Reny Picot',name:'Queso rallado hilo fundido · 1 kg',blk:'quesos',uso:'',cod:'17011',image:'assets/refrigerados/extra/reny-picot_quesos-rallados.png',w:720,h:720,alt:'Quesos rallados Reny Picot'},
    {group:'Quesos',brand:'Reny Picot',name:'Mozzarella · 150 g',blk:'quesos',uso:'',cod:'17004',image:'assets/refrigerados/extra/reny-picot_mozzarella-150g.png',w:720,h:720,alt:'Mozzarella Reny Picot, 150 g'},
    {group:'Quesos',brand:'Reny Picot',name:'Queso para untar · 2 kg',blk:'quesos',uso:'',cod:'17020',image:'assets/refrigerados/reny-crema-2kg.png',w:1000,h:1000,alt:'Cubo de queso crema natural Reny Picot de 2 kg'},
    {group:'Quesos',brand:'Reny Picot',name:'Queso para untar · cubo de 5 kg',blk:'quesos',uso:'',cod:'17018',image:X+'reny-picot_queso-crema-5kg.png',w:404,h:386,alt:'Cubo de queso crema para untar Reny Picot de 5 kg'},
    {group:'Quesos',brand:'Reny Picot',name:'Natillas de vainilla · listas para tomar',blk:'quesos',uso:'',image:'assets/refrigerados/extra/reny-picot_natillas-vainilla.png',w:441,h:900,alt:'Natillas de vainilla Reny Picot, brik listo para tomar y sin gluten'},
    {group:'Quesos',brand:'Reny Picot',name:'Chocolate a la taza · caliente o frío',blk:'quesos',uso:'',image:'assets/refrigerados/extra/reny-picot_chocolate-a-la-taza.png',w:298,h:496,alt:'Chocolate a la taza Reny Picot, brik listo para tomar, caliente o frío'},
    {group:'Quesos',brand:'Tranchetes',name:'Tranchetes · 7 lonchas, 131 g',blk:'quesos',uso:'',cod:'30000',image:'assets/refrigerados/extra/sin-marca-confirmada_queso-fundido-en-lonchas-131g.png',w:720,h:720,alt:'Queso fundido en lonchas, 131 g'},
    {group:'El Pozo',brand:'El Pozo',name:'Barqueta de bacon · 1 kg',blk:'pozo',uso:'h',cod:'20001',image:'assets/refrigerados/extra/elpozo_bacon-1kg.png',w:423,h:276,alt:'Bacon en lonchas, barqueta doble de 1 kg'},
    {group:'El Pozo',brand:'El Pozo',name:'Bacon pieza · kg',blk:'pozo',uso:'h',cod:'20015',image:'assets/refrigerados/extra/elpozo_bacon-pieza-kg.png',w:738,h:765,alt:'Bacon ahumado El Pozo en pieza, por kg'},
    {group:'El Pozo',brand:'El Pozo',name:'Fiambre de paleta para sándwich · 4 kg',blk:'pozo',uso:'h',cod:'20004',image:'assets/refrigerados/extra/elpozo_paleta-sandwich-4kg.png',w:650,h:1000,alt:'Fiambre de paleta para sándwich de ElPozo, pieza de 4 kg'},
    {group:'El Pozo',brand:'El Pozo',name:'Taquitos de jamón · 500 g',blk:'pozo',uso:'h',cod:'20014',image:'assets/refrigerados/extra/elpozo_taquitos-jamon-500g.png',w:756,h:1000,alt:'Taquitos de jamón curado de ElPozo, bandeja de 500 g'},
    {group:'El Pozo',brand:'El Pozo',name:'Salchichas hot dog · 1 kg (20 salchichas)',blk:'pozo',uso:'h',cod:'20033',image:'assets/refrigerados/extra/elpozo_salchichas-hot-dog-1kg.png',w:1000,h:805,alt:'Salchichas hot dog de ElPozo, paquete de 1 kg'},
    {group:'El Pozo',brand:'El Pozo',name:'Taquitos de jamón · 130 g',blk:'pozo',uso:'a',cod:'20028',image:'assets/refrigerados/extra/elpozo_taquitos-jamon-130g.png',w:550,h:432,alt:'Taquitos de jamón curado 1954 de El Pozo, envase de dos barquetas de 130 g'},
    {group:'El Pozo',brand:'El Pozo',name:'Jamón curado · 80 g',blk:'pozo',uso:'a',cod:'20025',image:'assets/refrigerados/extra/elpozo_jamon-curado-80g.png',w:617,h:900,alt:'Jamón curado Edición 1954 de El Pozo, lonchas, sobre de 80 g'},
    {group:'El Pozo',brand:'El Pozo',name:'Jamón cocido «1954» · 120 g',blk:'pozo',uso:'a',cod:'20024',image:'assets/refrigerados/extra/elpozo_jamon-cocido-1954-120g.png',w:596,h:552,alt:'Jamón cocido extra Edición 1954 de El Pozo, envase de 4 lonchas de 120 g'}
  ];

  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const fmtPrice = n => Number(n).toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const price = p => { const e = window.PRECIOS && window.PRECIOS[`refrigerados|${p.group}|${p.name}`]; return e ? `<p class="rf-price"><b>${fmtPrice(e.p)} €</b> <small>${esc(e.u || 'ud.')}</small></p>` : ''; };
  const inBlock = (p, b) => p.blk.split(',').includes(b.id);
  /* Hostelería / Alimentación: uso 'h', 'a' o 'ha' (las dos vistas). Lo no marcado en la lista se reparte aquí. */
  const USO = {
    'Smart Solutions': 'h',
    'Salchichas Frankfurt · pack de 4 × 140 g': 'a', 'Salchichas Jumbo · 350 g': 'a',
    'Queso de Burgos · brik de 1 kg': 'h', 'Queso para untar · 2 kg': 'h', 'Queso para untar · cubo de 5 kg': 'h', 'Queso rallado hilo fundido · 1 kg': 'h',
    'Queso de Burgos · 4 × 62,5 g': 'a', 'Queso en lonchas · 8 unidades': 'a', 'Emmental rallado · 60 g': 'a', 'Queso rallado en polvo · 100 g': 'a',
    'Mozzarella · 150 g': 'a', 'Tranchetes · 7 lonchas, 131 g': 'a',
    'Natillas de vainilla · listas para tomar': 'ha', 'Chocolate a la taza · caliente o frío': 'ha'
  };
  const usoOf = p => p.uso || USO[p.name] || USO[p.group] || 'ha';
  const enModo = (p, m) => usoOf(p).includes(m);
  let modo = 'h';
  const nav = document.querySelector('#rf-nav');
  const search = document.querySelector('#rf-search');
  const mount = document.querySelector('#rf-blocks');
  const count = document.querySelector('#rf-count');


  const card = (p, showBrand) => {
    const i = p.name.indexOf(' · ');
    const title = i < 0 ? p.name : p.name.slice(0, i);
    const fmt = i < 0 ? '' : p.name.slice(i + 3);
    return `<li${p.id ? ` id="${esc(p.id)}"` : ''} class="rf-card${p.image ? ' has-img' : ''}${p.plato ? ' has-plato' : ''}${p.peek ? ' has-peek' : ''}"${p.peek ? ' tabindex="0"' : ''}>${p.image ? `<figure class="rf-thumb"><img src="${esc(p.image)}" alt="${esc(p.alt || p.name)}" width="${p.w || 600}" height="${p.h || 600}" loading="lazy" decoding="async">${p.cap ? `<figcaption>${esc(p.cap)}</figcaption>` : ''}</figure>` : ''}<div class="rf-card-body">${showBrand ? `<span class="rf-brand">${esc(p.brand)}</span>` : ''}<h4>${esc(title)}</h4>${fmt ? `<p class="rf-fmt">${esc(fmt)}</p>` : ''}${p.venta ? `<p class="rf-venta">${esc(p.venta)}</p>` : ''}${p.ing ? `<p class="rf-ing"><b>Ingredientes:</b> ${esc(p.ing)}</p>` : ''}${p.plato ? `<p class="rf-plato"><b>Sugerencia de plato:</b> ${esc(p.plato)}</p>` : ''}${price(p)}</div>${p.peek ? `<figure class="rf-peek" aria-hidden="true" style="--pa:${p.pw || 1}/${p.ph || 3}"><img src="${esc(p.peek)}" alt="${esc(p.peekAlt || p.name)}" width="${p.pw || 200}" height="${p.ph || 600}" loading="lazy" decoding="async"></figure>` : ''}</li>`;
  };
  const list = (items, showBrand) => `<ul class="rf-grid">${items.map(p => card(p, showBrand)).join('')}</ul>`;
  const media = b => { const alt = modo === 'a' ? b.mediaA : b.mediaH; return `<div class="rf-media${b.mosaic && !alt ? ' is-mosaic' : ''}">${(alt || b.media).map(m => `<img class="${esc(m.cls || '')}" src="${esc(m.src)}" alt="${esc(m.alt)}" width="${m.w}" height="${m.h}" loading="lazy" decoding="async">`).join('')}</div>`; };

  function render() {
    const q = search.value.trim().toLocaleLowerCase('es');
    let total = 0, num = 0;
    const visibles = [];
    mount.innerHTML = blocks.map(b => {
      const items = products.filter(p => inBlock(p, b) && enModo(p, modo) && (!q || `${p.brand} ${p.name} ${p.group} ${p.plato || ''}`.toLocaleLowerCase('es').includes(q)));
      if (!items.length) return '';
      total += items.length; visibles.push(b); num++;
      const brands = new Set(items.map(p => p.brand));
      const showBrand = brands.size > 1;
      const body = list(items, showBrand);
      return `<section class="rf-block" id="bloque-${b.id}" aria-labelledby="bloque-${b.id}-t"><div class="rf-head"><div class="rf-head-copy">${b.logo ? `<img class="rf-head-logo" src="${esc(b.logo.src)}" alt="${esc(b.logo.alt)}" width="${b.logo.w}" height="${b.logo.h}" decoding="async">` : ''}<p class="rf-num">${String(num).padStart(2, '0')} <span>${esc(b.kicker)}</span></p><h2 id="bloque-${b.id}-t">${esc(b.title)}</h2><p class="rf-lead">${esc((modo === 'a' ? b.leadA : b.leadH) || b.lead)}</p><p class="rf-count-b">${items.length} ${items.length === 1 ? 'referencia' : 'referencias'}</p></div>${media(b)}</div>${body}</section>`;
    }).join('') || '<p class="rf-empty">No hay referencias con esa búsqueda. Prueba con otra palabra.</p>';
    count.textContent = `${total} ${total === 1 ? 'referencia' : 'referencias'}`;
    nav.innerHTML = visibles.map(b => `<a href="#bloque-${b.id}">${esc(b.chip)}</a>`).join('');
  }

  /* Hostelería / Alimentación: dos vistas en la misma página */
  const modoNav = document.querySelector('.sh-sub.ds-modo');
  const PORTADA_A = { src: 'assets/refrigerados/portada-refrigerados-alimentacion.jpg?v=6', w: 1800, h: 800, alt: 'Sobres de jamón, chorizo y fiambre, quesos y natillas para la nevera' };
  const opening = document.querySelector('.pw-opening'), opImg = opening && opening.querySelector('.pw-opening-bg'), opTxt = opening && opening.querySelector('.pw-opening-copy > p:not(.pw-kicker)'), opMore = opening && opening.querySelector('.pw-more-text'), opBot = opening && opening.querySelector('.pw-opening-bottom span');
  const ORIG = opImg ? { src: opImg.getAttribute('src'), w: opImg.getAttribute('width'), h: opImg.getAttribute('height'), alt: opImg.getAttribute('alt'), txt: opTxt ? opTxt.textContent : '', bot: opBot ? opBot.textContent : '' } : null;
  function aplicarModo() {
    if (modoNav) modoNav.querySelectorAll('a').forEach(a => { if (a.dataset.modo === modo) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    document.documentElement.setAttribute('data-despensa', modo);
    if (opImg) {
      const c = modo === 'a' ? PORTADA_A : ORIG; opening.classList.toggle('is-copy-right', modo === 'a');
      if (opImg.getAttribute('src') !== c.src) { opImg.setAttribute('src', c.src); opImg.setAttribute('width', c.w); opImg.setAttribute('height', c.h); opImg.setAttribute('alt', c.alt); }
      if (opTxt) opTxt.textContent = modo === 'a' ? 'Fiambre, embutido, quesos y postres lácteos en sobre y formato pequeño, para tu nevera.' : ORIG.txt;
      if (opMore) opMore.hidden = modo !== 'h';
      if (opBot) opBot.textContent = modo === 'a' ? 'Una selección para tu tienda' : ORIG.bot;
    }
    render();
  }
  function colocarNav() {
    const hd = document.querySelector('.site-header');
    if (!hd || !modoNav) return;
    modoNav.style.top = Math.round((parseFloat(getComputedStyle(hd).top) || 0) + hd.offsetHeight) + 'px';
  }
  colocarNav(); ['load', 'resize', 'orientationchange'].forEach(ev => window.addEventListener(ev, colocarNav)); setTimeout(colocarNav, 400); setTimeout(colocarNav, 1500); setTimeout(colocarNav, 3500);
  function modoDeHash() {
    const h = decodeURIComponent((location.hash || '').slice(1));
    if (h === 'hosteleria') return 'h';
    if (h === 'alimentacion') return 'a';
    if (!h) return null;
    const blk = h.startsWith('bloque-') ? h.slice(7) : null;
    const prod = products.find(p => p.id === h);
    const lista = blk ? products.filter(p => p.blk.split(',').includes(blk)) : prod ? [prod] : [];
    if (!lista.length) return null;
    return lista.some(p => enModo(p, 'h')) ? 'h' : 'a';
  }
  modo = modoDeHash() || 'h';
  if (modoNav) {
    modoNav.addEventListener('click', e => {
      const a = e.target.closest('a[data-modo]');
      if (!a) return;
      e.preventDefault();
      if (a.dataset.modo === modo) return;
      /* sección actual: misma marca en la otra vista (o la más cercana) */
      const bottom = (modoNav ? modoNav.getBoundingClientRect().bottom : 140) + 40;
      let cur = null;
      mount.querySelectorAll('.rf-block').forEach(sec => { const r = sec.getBoundingClientRect(); if (r.top <= bottom && r.bottom > bottom) cur = sec.id.replace('bloque-', ''); });
      modo = a.dataset.modo;
      history.replaceState(null, '', modo === 'h' ? '#hosteleria' : '#alimentacion');
      aplicarModo();
      window.scrollTo(0, 0);
      let tgt = null;
      if (cur) {
        const ids = blocks.map(b => b.id), par = { 'navidul': 'navidul-alimentacion', 'navidul-alimentacion': 'navidul' }, vis = [...mount.querySelectorAll('.rf-block')].map(x => x.id.replace('bloque-', ''));
        tgt = [cur, par[cur]].find(x => x && vis.includes(x)) || vis.slice().sort((x, y) => Math.abs(ids.indexOf(x) - ids.indexOf(cur)) - Math.abs(ids.indexOf(y) - ids.indexOf(cur)))[0] || null;
      }
      if (tgt) [250, 700, 1400].forEach(ms => setTimeout(() => {
        const t = document.getElementById('bloque-' + tgt); if (!t) return;
        let y = 0, e = t; while (e) { y += e.offsetTop; e = e.offsetParent; }
        const html = document.documentElement, prev = html.style.scrollBehavior; html.style.scrollBehavior = 'auto';
        window.scrollTo(0, Math.max(0, y - (modoNav ? modoNav.getBoundingClientRect().bottom : 140) - 8)); html.style.scrollBehavior = prev;
      }, ms));
    });
    window.addEventListener('hashchange', () => { const m = modoDeHash(); if (m && m !== modo) { modo = m; aplicarModo(); } });
  }
  search.addEventListener('input', render);
  aplicarModo();
  if (location.hash.length > 1) setTimeout(() => { const t = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (t) { t.scrollIntoView({ block: 'center' }); if (t.classList.contains('rf-card') && t.hasAttribute('tabindex')) t.focus({ preventScroll: true }); } }, 120);
})();

/* La foto escondida sale al lado de la tarjeta: a la derecha si cabe y, si no, a la izquierda */
(function () {
  function place(e) {
    var c = e.target && e.target.closest && e.target.closest('.rf-card.has-peek');
    if (!c) return;
    var pk = c.querySelector('.rf-peek');
    if (!pk) return;
    var r = c.getBoundingClientRect(), w = pk.offsetWidth + 20, vw = document.documentElement.clientWidth;
    var right = vw - r.right, left = r.left;
    if (right >= w || right >= left) delete c.dataset.peek; else c.dataset.peek = 'left';
  }
  document.addEventListener('mouseover', place);
  document.addEventListener('focusin', place);
})();

/* Aviso de novedad: sale 5 segundos al entrar en la página, durante 1 mes */
(function () {
  /* se muestra durante 1 mes (del 10-12-2026 al 10-01-2027) */
  if (Date.now() > new Date(2027, 0, 10, 23, 59, 59).getTime()) return;
  var d = document.createElement('div');
  d.className = 'rf-novedad'; d.setAttribute('role', 'status');
  d.innerHTML = '<img src="assets/refrigerados/extra/campofrio_chopped-80g.png" width="352" height="523" alt="Chopped cocido en lata de Campofrío, envase de 80 g"><div><b>Novedad</b><strong>Descubre el nuevo Chopped cocido en lata</strong><span>Con 85 % de carne. Cocido en lata para mantener todo su sabor y jugosidad, potenciando el aroma. Campofrío, en lonchas · 80 g.</span></div><button type="button" aria-label="Cerrar">×</button>';
  document.body.appendChild(d);
  var t, w, hecho = false, root = document.documentElement;
  function cerrar() { d.classList.remove('is-on'); clearTimeout(t); setTimeout(function () { d.remove(); }, 500); }
  d.querySelector('button').addEventListener('click', cerrar);
  /* sale 2 s después de entrar en la vista Alimentación y dura 5 s */
  function revisar() {
    if (hecho) return;
    if (root.getAttribute('data-despensa') === 'a') {
      if (!w) w = setTimeout(function () {
        w = null;
        if (hecho || root.getAttribute('data-despensa') !== 'a') return;
        hecho = true; d.classList.add('is-on'); t = setTimeout(cerrar, 5000);
      }, 2000);
    } else if (w) { clearTimeout(w); w = null; }
  }
  new MutationObserver(revisar).observe(root, { attributes: true, attributeFilter: ['data-despensa'] });
  revisar();
})();
