export interface Treatment {
  id: string;
  title: { TR: string; EN: string };
  slug: string;
  description: { TR: string; EN: string };
  image: string;
  details: { TR: string; EN: string };
}

export const treatments: Treatment[] = [
  {
    id: '1',
    title: { TR: 'Saç Ekimi', EN: 'Hair Transplant' },
    slug: 'sac-ekimi',
    description: { 
      TR: 'Modern tekniklerle doğal ve kalıcı saç ekimi çözümleri.', 
      EN: 'Natural and permanent hair transplant solutions with modern techniques.' 
    },
    image: 'https://i.pinimg.com/736x/5a/1d/4b/5a1d4b0b46987021026d8af37c962059.jpg',
    details: { 
      TR: 'FUE ve DHI teknikleri ile en doğal sonuçları elde ediyoruz. Uzman ekibimizle saç dökülmesi sorununuza kalıcı çözüm sunuyoruz.',
      EN: 'We achieve the most natural results with FUE and DHI techniques. We offer a permanent solution to your hair loss problem with our expert team.'
    }
  },
  {
    id: '2',
    title: { TR: 'Botoks', EN: 'Botox' },
    slug: 'botoks',
    description: { 
      TR: 'Kırışıklık giderme ve gençleşme için profesyonel botoks uygulamaları.', 
      EN: 'Professional botox applications for wrinkle removal and rejuvenation.' 
    },
    image: 'https://i.pinimg.com/736x/0a/d8/15/0ad8158f160e97cbccf6443a957d9593.jpg',
    details: { 
      TR: 'Mimik çizgilerini hafifletmek ve daha taze bir görünüm kazanmak için güvenli botoks uygulamaları yapıyoruz.',
      EN: 'We perform safe botox applications to soften facial lines and gain a fresher appearance.'
    }
  },
  {
    id: '3',
    title: { TR: 'Lazer Tedavisi', EN: 'Laser Treatment' },
    slug: 'lazer-tedavisi',
    description: { 
      TR: 'Cilt lekeleri ve damarsal sorunlar için gelişmiş lazer çözümleri.', 
      EN: 'Advanced laser solutions for skin spots and vascular problems.' 
    },
    image: 'https://i.pinimg.com/736x/a9/a2/65/a9a26517b99c4bf65e38683c4ae6c406.jpg',
    details: { 
      TR: 'Son teknoloji lazer cihazlarımızla cilt tonu eşitsizlikleri, lekeler ve damar genişlemeleri için etkili tedaviler sunuyoruz.',
      EN: 'We offer effective treatments for skin tone inequalities, spots, and vascular dilations with our state-of-the-art laser devices.'
    }
  },
  {
    id: '4',
    title: { TR: 'Cilt Gençleştirme', EN: 'Skin Rejuvenation' },
    slug: 'cilt-genclestirme',
    description: { 
      TR: 'Cildinize canlılık ve sıkılık kazandıran anti-aging uygulamalar.', 
      EN: 'Anti-aging applications that give your skin vitality and firmness.' 
    },
    image: 'https://i.pinimg.com/736x/86/62/c4/8662c495499476417458bba348b76493.jpg',
    details: { 
      TR: 'Mezoterapi, PRP ve radyofrekans gibi yöntemlerle cildin kolajen üretimini artırarak gençleşme sağlıyoruz.',
      EN: 'We provide rejuvenation by increasing the skin\'s collagen production with methods such as mesotherapy, PRP, and radiofrequency.'
    }
  },
  {
    id: '5',
    title: { TR: 'Dermal Dolgu', EN: 'Dermal Filler' },
    slug: 'dermal-dolgu',
    description: { 
      TR: 'Yüz hatlarını belirginleştirme ve hacim kazandırma uygulamaları.', 
      EN: 'Applications for defining facial features and gaining volume.' 
    },
    image: 'https://i.pinimg.com/1200x/de/e7/d6/dee7d66c172502837fb31aadd1c94df3.jpg',
    details: { 
      TR: 'Dudak dolgusu, elmacık kemiği belirginleştirme ve nazolabial çizgilerin giderilmesi için hyaluronik asit bazlı dolgu uygulamaları.',
      EN: 'Hyaluronic acid-based filler applications for lip filling, cheekbone definition, and removal of nasolabial lines.'
    }
  },
  {
    id: '6',
    title: { TR: 'Medikal Cilt Bakımı', EN: 'Medical Skincare' },
    slug: 'medikal-cilt-bakimi',
    description: { 
      TR: 'Cildin derinlemesine temizlenmesi ve beslenmesi için uzman bakımlar.', 
      EN: 'Expert treatments for deep cleaning and nourishment of the skin.' 
    },
    image: 'https://i.pinimg.com/1200x/eb/11/3a/eb113a325b657f270ecd5d52d287e866.jpg',
    details: { 
      TR: 'Cilt tipinize özel ürünler ve profesyonel tekniklerle cildinizi kirden arındırıyor, nemlendiriyor ve canlandırıyoruz.',
      EN: 'We purify your skin from dirt, moisturize, and revitalize it with products special to your skin type and professional techniques.'
    }
  }
];
