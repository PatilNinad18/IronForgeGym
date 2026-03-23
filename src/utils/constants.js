/**
 * utils/constants.js
 * All site content lives here — easy to swap for a CMS / API later.
 */

export const SITE_NAME = 'IronForge'
export const SITE_TAGLINE = 'Forge Your Body. Forge Your Legacy.'

export const CONTACT = {
  phone: '+91 98765 43210',
  whatsapp: '+919876543210',
  whatsappMessage: 'Hi! I want to know more about IronForge memberships.',
  email: 'hello@ironforge.gym',
  address: 'Plot 42, Koregaon Park, Pune, Maharashtra 411001',
  mapEmbedSrc:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.6398657396397!2d73.8929!3d18.5362!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDMyJzEwLjIiTiA3M8KwNTMnMzQuNiJF!5e0!3m2!1sen!2sin!4v1690000000000',
}

export const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
]

export const STATS = [
  { value: '12+', label: 'Years of Excellence' },
  { value: '4800+', label: 'Active Members' },
  { value: '60+', label: 'Expert Trainers' },
  { value: '98%', label: 'Member Satisfaction' },
]

export const PRICING_PLANS = [
  {
    name: 'Starter',
    price: '₹999',
    period: '/month',
    description: 'Perfect for beginners taking their first step.',
    features: [
      'Full gym access (6 AM – 10 PM)',
      'Locker room & shower',
      '1 group class / week',
      'Fitness assessment',
    ],
    cta: 'Get Started',
    highlight: false,
  },
  {
    name: 'Pro',
    price: '₹1,799',
    period: '/month',
    description: 'Our most popular plan for serious athletes.',
    features: [
      'Unlimited gym access (24/7)',
      'Unlimited group classes',
      '2 PT sessions / month',
      'Nutrition consultation',
      'Access to sauna & steam',
    ],
    cta: 'Go Pro',
    highlight: true,
  },
  {
    name: 'Elite',
    price: '₹2,999',
    period: '/month',
    description: 'The complete transformation package.',
    features: [
      'Everything in Pro',
      '8 PT sessions / month',
      'Custom meal plan',
      'Body composition tracking',
      'Priority booking & guest passes',
    ],
    cta: 'Go Elite',
    highlight: false,
  },
]

export const TESTIMONIALS = [
  {
    name: 'Arjun Mehta',
    role: 'Software Engineer',
    text: 'IronForge completely transformed my lifestyle. Lost 18 kg in 6 months with the help of the incredible trainers here. The 24/7 access fits my crazy schedule perfectly.',
    avatar: 'AM',
    rating: 5,
  },
  {
    name: 'Priya Sharma',
    role: 'Marketing Manager',
    text: "The community here is unlike anything I've experienced. Trainers genuinely care about your progress. The classes are energetic, challenging, and addictive!",
    avatar: 'PS',
    rating: 5,
  },
  {
    name: 'Rohit Desai',
    role: 'Entrepreneur',
    text: "World-class equipment, immaculate hygiene, and trainers who actually know their science. IronForge is the only gym I've stuck with for more than a year.",
    avatar: 'RD',
    rating: 5,
  },
  {
    name: 'Sneha Kulkarni',
    role: 'Physiotherapist',
    text: "As a physio, I appreciate how the trainers here focus on form and injury prevention. It's rare to find a gym with such a knowledgeable and safety-conscious team.",
    avatar: 'SK',
    rating: 5,
  },
]

export const GALLERY_IMAGES = [
  {
    src: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
    alt: 'Main gym floor with barbells',
    span: 'col-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=80',
    alt: 'Cardio zone treadmills',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1581009137042-c552e485697a?w=600&q=80',
    alt: 'Free weights area',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80',
    alt: 'Group fitness class',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&q=80',
    alt: 'Personal training session',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&q=80',
    alt: 'Evening gym atmosphere',
    span: 'col-span-2',
  },
]
