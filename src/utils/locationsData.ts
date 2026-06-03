export interface LocationData {
  id: string;
  name: string;
  image: string;
  description: string;
}

export const locationsData: LocationData[] = [
  {
    id: 'istanbul',
    name: 'اسطنبول',
    image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'تجمع برامجنا في اسطنبول بين التدريب الاحترافي بأحدث التقنيات وسحر القارتين، مع إقامة فاخرة وجولات حصرية في البوسفور وأرقى المعالم التاريخية.'
  },
  {
    id: 'trabzon',
    name: 'طرابزون',
    image: 'https://images.unsplash.com/photo-1605022936264-d57a9e20942a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    description: 'استكشف آفاقاً مهنية جديدة في أحضان طبيعة طرابزون الخلابة، حيث تتناغم الدورات المتقدمة مع الهواء النقي وبرامج سياحية استثنائية في البحر الأسود.'
  },
  {
    id: 'kuala-lumpur',
    name: 'كوالالمبور',
    image: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?q=80&w=1164&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    description: 'ارتقِ بخبراتك في قلب آسيا النابض كوالالمبور عبر تدريب عصري، مقترن بتجربة رفاهية مطلقة بين ناطحات السحاب والمزارات الثقافية المتنوعة.'
  },

  {
    id: 'bursa',
    name: 'بورصة',
    image: 'https://plus.unsplash.com/premium_photo-1664475030299-590e428e77c0?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    description: 'طور كفاءاتك في مدينة بورصة الخضراء ضمن بيئة تدريبية متطورة، واستمتع بتجربة سياحية متكاملة تشمل القمم الثلجية والمواقع الأثرية العريقة.'
  },

  {
    id: 'izmir',
    name: 'ازمير',
    image: 'https://images.unsplash.com/photo-1554388761-825ad61db772?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    description: 'صقل مهاراتك المتقدمة على سواحل بحر إيجة في إزمير، واستمتع بمزيج فريد يجمع بين النمو المهني المتميز والإطلالات البحرية مع أرقى خدمات الاستضافة.'
  },
  {
    id: 'muscat',
    name: 'مسقط',
    image: 'https://images.unsplash.com/photo-1512632578888-169bbbc64f33?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'عزز مسارك المهني في العاصمة العمانية مسقط ببرامج تدريبية تدمج الأصالة بالتطور، مدعومة بخدمات فندقية استثنائية وتجارب سياحية لن تُنسى.'
  }
];
