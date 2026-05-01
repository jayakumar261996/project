export const siteData = {
  church: {
    name: "Calvary Temple",
    tagline: "Where Faith Comes Alive",
    description:
      "A Spirit-filled church in the heart of Hyderabad, reaching millions with the Gospel of Jesus Christ through worship, prayer, and community.",
    phone: "+91 40 66 45 45 45",
    email: "info@calvarytemple.in",
    address: "Calvary Temple Road, Hyder Nagar, Hyderabad, Telangana – 500 049",
    pastor: "Dr. P. Satish Kumar",
    founded: 2003,
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Christian_cross.svg/120px-Christian_cross.svg.png",
  },

  nav: [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Watch", path: "/watch" },
    { label: "Prayer", path: "/prayer" },
    { label: "Sponsor", path: "/sponsor" },
    { label: "Contact", path: "/contact" },
  ],

  routes: [
    { label: "Home", path: "/", component: "Home", nav: true },
    { label: "About", path: "/about", component: "About", nav: true },
    { label: "Watch", path: "/watch", component: "Watch", nav: true },
    { label: "Prayer", path: "/prayer", component: "Prayer", nav: true },
    { label: "Sponsor", path: "/sponsor", component: "Sponsor", nav: true },
    { label: "Contact", path: "/contact", component: "Contact", nav: true },
    { path: "/prayer/:id", component: "PrayerDetail", nav: false },
  ],

  home: {
    hero: {
      title: "Experience the",
      highlight: "Presence of God",
      subtitle:
        "Join thousands every week as we worship, pray, and grow together in faith. You are welcome here.",
      cta: "Watch Live",
      ctaSecondary: "Submit Prayer Request",
      backgroundImage:
        "https://images.unsplash.com/photo-1438032005730-c779502df39b?w=1600&q=80",
    },
    serviceTimes: [
      { session: "1st Service", time: "6:00 AM – 8:00 AM", days: "Sunday" },
      { session: "2nd Service", time: "9:00 AM – 11:00 AM", days: "Sunday" },
      { session: "3rd Service", time: "12:00 PM – 2:00 PM", days: "Sunday" },
      { session: "Evening Service", time: "6:00 PM – 8:00 PM", days: "Sunday" },
    ],
    stats: [
      { value: "100M+", label: "Online Viewers" },
      { value: "650+", label: "TV Programs/Month" },
      { value: "17", label: "Languages" },
      { value: "2003", label: "Year Founded" },
    ],
    ministries: [
      {
        icon: "📺",
        title: "TV Ministry",
        description:
          "Calvary Swaram broadcasts daily across all major channels, reaching millions nationally and internationally.",
        image:
          "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&q=80",
      },
      {
        icon: "🌍",
        title: "Global Ministry",
        description:
          "Missionaries and outreach programs spanning continents, planting churches and transforming communities.",
        image:
          "https://images.unsplash.com/photo-1473091534298-04dcbce3278c?w=600&q=80",
      },
      {
        icon: "🙏",
        title: "Prayer Ministry",
        description:
          "24/7 intercessory prayer covering families, nations, and personal needs of thousands of believers.",
        image:
          "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80",
      },
    ],
    testimonials: [
      {
        name: "Priya Reddy",
        location: "Hyderabad",
        text: "My family was completely restored after submitting our prayer request. God answered miraculously through this ministry.",
        avatar:
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
      },
      {
        name: "Ravi Kumar",
        location: "Bangalore",
        text: "I watch the live services every Sunday from Bangalore. The Word of God preached here has changed my life completely.",
        avatar:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80",
      },
      {
        name: "Sunita Thomas",
        location: "Chennai",
        text: "Brother Satish Kumar's teachings helped me through the darkest time of my life. This ministry is truly a blessing.",
        avatar:
          "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
      },
    ],
  },

  about: {
    hero: {
      title: "About Calvary Temple",
      subtitle: "A Story of Faith, Miracles & God's Grace",
      backgroundImage:
        "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=1600&q=80",
    },
    pastor: {
      name: "Dr. P. Satish Kumar",
      title: "Founder & Senior Pastor",
      bio: `Dr. P. Satish Kumar, known as the Man of God, is the founder and senior pastor of Calvary Temple. Born with a passion for the lost, he has dedicated his life to preaching the pure Word of God and demonstrating the love of Christ through deeds.

In 2003, he launched Calvary Swaram (The Voice of Calvary), a Telugu Christian television program that has grown to broadcast across 650 programs monthly in 17 languages. His interviews on TBN, DayStar, and God Channel have received commendable viewership worldwide.

Despite early financial hardships — including a time when he couldn't afford a single ₹20,000 broadcast fee — God's faithfulness has elevated this ministry to reach over 100 million people online and countless more through television.`,
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&q=80",
    },
    history: [
      {
        year: "2003",
        title: "The Beginning",
        description:
          "Calvary Swaram TV program launched on Miracle-net, reaching Telugu-speaking believers.",
      },
      {
        year: "2005",
        title: "Church Established",
        description:
          "Calvary Temple church building constructed in Hyder Nagar, Hyderabad.",
      },
      {
        year: "2010",
        title: "Expanding Reach",
        description:
          "Broadcasts expanded to all major satellite channels across India.",
      },
      {
        year: "2015",
        title: "Global Ministry",
        description:
          "International outreach programs established, translating sermons into 17 languages.",
      },
      {
        year: "2020",
        title: "Digital Milestone",
        description:
          "Online viewership crosses 100 million as digital ministry accelerates.",
      },
      {
        year: "2023",
        title: "20 Years of Grace",
        description:
          "Celebrating two decades of God's faithfulness with expanded services and outreach.",
      },
    ],
    beliefs: [
      {
        title: "The Holy Bible",
        description:
          "We believe in the Holy Bible as the inspired Word of God, our supreme authority for faith and practice.",
      },
      {
        title: "The Holy Trinity",
        description:
          "We believe in one God, eternally existing in three persons: Father, Son, and Holy Spirit.",
      },
      {
        title: "Salvation",
        description:
          "We believe in salvation by grace through faith in Jesus Christ alone.",
      },
      {
        title: "Divine Healing",
        description:
          "We believe divine healing of the sick is a privilege provided for in Christ's atonement.",
      },
      {
        title: "The Holy Spirit",
        description:
          "We believe in the baptism of the Holy Spirit with evidence of speaking in tongues.",
      },
      {
        title: "Second Coming",
        description:
          "We believe in the blessed hope — the imminent, bodily return of Jesus Christ.",
      },
    ],
  },

  watch: {
    hero: {
      title: "Watch Live",
      subtitle: "Join us for live worship and the Word every Sunday",
      backgroundImage:
        "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1600&q=80",
    },
    liveEmbedUrl: "https://www.youtube.com/embed/live_stream?channel=UCxxxxxx",
    youtubeChannelUrl: "https://www.youtube.com/@calvarytempleindia",
    channels: [
      { name: "Gem TV", language: "Telugu", time: "6:00 AM Daily" },
      { name: "Maa TV", language: "Telugu", time: "8:00 AM Daily" },
      { name: "Star Maa", language: "Telugu", time: "7:30 AM Sunday" },
      { name: "Zee Telugu", language: "Telugu", time: "6:30 AM Daily" },
      { name: "TBN", language: "English", time: "Select dates" },
      { name: "DayStar", language: "English", time: "Select dates" },
    ],
    recentSermons: [
      {
        id: "1",
        title: "The Power of Faith",
        pastor: "Dr. P. Satish Kumar",
        date: "April 20, 2025",
        duration: "58 min",
        thumbnail:
          "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=400&q=80",
        youtubeId: "dQw4w9WgXcQ",
      },
      {
        id: "2",
        title: "Walking in God's Grace",
        pastor: "Dr. P. Satish Kumar",
        date: "April 13, 2025",
        duration: "62 min",
        thumbnail:
          "https://images.unsplash.com/photo-1519834785169-98be25ec3f84?w=400&q=80",
        youtubeId: "dQw4w9WgXcQ",
      },
      {
        id: "3",
        title: "Miracles Still Happen",
        pastor: "Dr. P. Satish Kumar",
        date: "April 6, 2025",
        duration: "54 min",
        thumbnail:
          "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=400&q=80",
        youtubeId: "dQw4w9WgXcQ",
      },
      {
        id: "4",
        title: "The Father's Love",
        pastor: "Dr. P. Satish Kumar",
        date: "March 30, 2025",
        duration: "49 min",
        thumbnail:
          "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&q=80",
        youtubeId: "dQw4w9WgXcQ",
      },
    ],
  },

  prayer: {
    hero: {
      title: "Submit a Prayer Request",
      subtitle:
        "Cast your burdens upon the Lord and He will sustain you. We believe God answers prayer.",
      backgroundImage:
        "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1600&q=80",
    },
    categories: [
      {
        id: "financial",
        title: "Financial Problems",
        icon: "💰",
        description: "Pray for provision, debt relief, and financial breakthrough.",
        verse: "Philippians 4:19",
        color: "amber",
      },
      {
        id: "family",
        title: "For Family",
        icon: "👨‍👩‍👧",
        description: "Pray for family unity, restoration, and protection.",
        verse: "Joshua 24:15",
        color: "blue",
      },
      {
        id: "healing",
        title: "For Healing",
        icon: "❤️‍🩹",
        description: "Pray for physical, emotional, and spiritual healing.",
        verse: "James 5:16",
        color: "red",
      },
      {
        id: "exams",
        title: "For Exams",
        icon: "📚",
        description: "Pray for wisdom, focus, and success in studies.",
        verse: "James 1:5",
        color: "green",
      },
      {
        id: "children",
        title: "For Children",
        icon: "👶",
        description: "Pray for children's protection, future, and faith.",
        verse: "Proverbs 22:6",
        color: "purple",
      },
      {
        id: "spiritual",
        title: "Spiritual Life",
        icon: "✨",
        description: "Pray for spiritual growth, renewal, and deeper faith.",
        verse: "Psalm 51:10",
        color: "teal",
      },
      {
        id: "emergency",
        title: "For Emergency",
        icon: "🆘",
        description: "Urgent prayer for crisis situations and immediate needs.",
        verse: "Psalm 46:1",
        color: "orange",
      },
      {
        id: "marriage",
        title: "For Marriage",
        icon: "💍",
        description: "Pray for a spouse, marital restoration, or wedding.",
        verse: "Ecclesiastes 4:9",
        color: "pink",
      },
    ],
    promise:
      '"And this is the confidence that we have toward him, that if we ask anything according to his will he hears us." — 1 John 5:14',
  },

  sponsor: {
    hero: {
      title: "Partner With Us",
      subtitle:
        "Your generous gift helps us reach millions more with the Gospel of Jesus Christ.",
      backgroundImage:
        "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=1600&q=80",
    },
    impact: [
      { amount: "₹500", impact: "Sponsors one TV program episode" },
      { amount: "₹2,000", impact: "Reaches 10,000 viewers with the Gospel" },
      { amount: "₹10,000", impact: "Translates a sermon into one language" },
      { amount: "₹50,000", impact: "Funds a month of rural outreach ministry" },
    ],
    methods: [
      {
        title: "Online Transfer",
        icon: "💳",
        details: "Instant and secure via our payment gateway",
        action: "Donate Now",
        link: "https://checkout.freecharge.in/api/v1/co/payment_link/init?linkId=cb7ce012-d03f-4101-9a21-69824cf5d868",
      },
      {
        title: "Bank Transfer",
        icon: "🏦",
        details: "Account: Calvary Temple | SBI | IFSC: SBIN0020093",
        action: "Copy Details",
        link: "#",
      },
      {
        title: "Cheque / DD",
        icon: "📋",
        details: 'Payable to "Calvary Temple" — mail to our Hyderabad address',
        action: "Get Address",
        link: "#",
      },
    ],
    testimonials: [
      {
        name: "Anand Babu",
        text: "I started sponsoring one program monthly. Knowing my gift reaches lakhs of people with the Gospel fills me with joy.",
        avatar:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
      },
      {
        name: "Grace Varghese",
        text: "This ministry transformed my own life. Giving back is the least I can do for what God has done through Calvary Temple.",
        avatar:
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
      },
    ],
  },

  contact: {
    hero: {
      title: "Get in Touch",
      subtitle: "We would love to hear from you. Reach out anytime.",
      backgroundImage:
        "https://images.unsplash.com/photo-1423345189598-f0a9c6d33eda?w=1600&q=80",
    },
    details: [
      {
        icon: "📍",
        label: "Address",
        value:
          "Calvary Temple Road, Hyder Nagar, Hyderabad, Telangana – 500 049",
      },
      { icon: "📞", label: "Phone", value: "+91 40 66 45 45 45" },
      { icon: "✉️", label: "Email", value: "info@calvarytemple.in" },
      {
        icon: "🕐",
        label: "Office Hours",
        value: "Mon – Sat: 9:00 AM – 6:00 PM",
      },
    ],
    socials: [
      {
        platform: "YouTube",
        url: "https://www.youtube.com/@calvarytempleindia",
        icon: "▶",
      },
      {
        platform: "Instagram",
        url: "https://www.instagram.com/calvarytempleindia/",
        icon: "◉",
      },
      { platform: "Facebook", url: "#", icon: "f" },
      { platform: "Twitter/X", url: "#", icon: "𝕏" },
    ],
  },

  footer: {
    tagline: "Reaching the Unreachable with the Unchanging Gospel.",
    copyright: `© ${new Date().getFullYear()} Calvary Temple India. All rights reserved.`,
    links: [
      { label: "Privacy Policy", path: "#" },
      { label: "Terms & Conditions", path: "#" },
    ],
  },
};