import axios from 'axios';

// Mock API endpoints
const BASE_URL = 'https://dummyjson.com';

// Sri Lankan destinations data
const sriLankanDestinations = [
  {
    id: 1,
    title: 'Sigiriya Rock Fortress',
    description: 'Ancient rock fortress and palace ruins, one of Sri Lanka\'s most iconic landmarks. Climb 1,200 steps to reach the summit and witness breathtaking views.',
    image: 'https://i.pinimg.com/1200x/31/f7/29/31f7298c89811810b8b225864c9e3390.jpg',
    price: 3500,
    status: 'UNESCO World Heritage',
    location: 'Central Province',
    rating: 4.8,
    category: 'Historical'
  },
  {
    id: 2,
    title: 'Ella Nine Arches Bridge',
    description: 'Spectacular railway bridge built during British colonial period. Perfect spot for Instagram photos and train watching.',
    image: 'https://i.pinimg.com/736x/b2/2d/bd/b22dbdadfda9588d84185f74553bae99.jpg',
    price: 0,
    status: 'Popular',
    location: 'Uva Province',
    rating: 4.7,
    category: 'Scenic'
  },
  {
    id: 3,
    title: 'Nuwara Eliya Tea Plantations',
    description: 'Experience the cool climate of \'Little England\' surrounded by emerald tea plantations and colonial architecture.',
    image: 'https://i.pinimg.com/736x/eb/ec/a2/ebeca29c596012e907cbc2fa92904b45.jpg',
    price: 2500,
    status: 'Active',
    location: 'Central Province',
    rating: 4.6,
    category: 'Nature'
  },
  {
    id: 4,
    title: 'Galle Dutch Fort',
    description: 'Historic fort built by Portuguese and later fortified by Dutch. Charming cobblestone streets with cafes and boutiques.',
    image: 'https://i.pinimg.com/1200x/66/aa/58/66aa5879863193fd6046e879e519f730.jpg',
    price: 1500,
    status: 'UNESCO World Heritage',
    location: 'Southern Province',
    rating: 4.5,
    category: 'Historical'
  },
  {
    id: 5,
    title: 'Kandy Temple of Tooth',
    description: 'Sacred Buddhist temple housing the relic of Buddha\'s tooth. Center of annual Esala Perahera festival.',
    image: 'https://i.pinimg.com/736x/99/ef/39/99ef395445175ca6d9557cfeea29ff0a.jpg',
    price: 2000,
    status: 'Sacred',
    location: 'Central Province',
    rating: 4.9,
    category: 'Religious'
  },
  {
    id: 6,
    title: 'Yala National Park',
    description: 'Premier wildlife destination famous for leopard sightings. Home to elephants, crocodiles, and diverse bird species.',
    image: 'https://i.pinimg.com/736x/95/31/59/9531592831e98e15c1816140953039db.jpg',
    price: 6000,
    status: 'Wildlife Paradise',
    location: 'Southern Province',
    rating: 4.4,
    category: 'Wildlife'
  },
  {
    id: 7,
    title: 'Mirissa Beach',
    description: 'Pristine golden beach perfect for whale watching, surfing, and stunning sunsets. Popular backpacker destination.',
    image: 'https://i.pinimg.com/736x/ca/66/7f/ca667f397295af5a4202003e4d99c321.jpg',
    price: 0,
    status: 'Popular',
    location: 'Southern Province',
    rating: 4.3,
    category: 'Beach'
  },
  {
    id: 8,
    title: 'Polonnaruwa Ancient City',
    description: 'Well-preserved ruins of medieval capital. Explore ancient palaces, temples, and the famous Gal Vihara rock sculptures.',
    image: 'https://i.pinimg.com/1200x/0e/62/e5/0e62e5bd508b9d0a60a9d6e6828162d3.jpg',
    price: 3000,
    status: 'UNESCO World Heritage',
    location: 'North Central Province',
    rating: 4.6,
    category: 'Historical'
  },
  {
    id: 9,
    title: 'Adam\'s Peak (Sri Pada)',
    description: 'Sacred mountain with pilgrimage trail. Climb during season (Dec-May) to witness spectacular sunrise views.',
    image: 'https://i.pinimg.com/736x/02/fb/c9/02fbc989dc781146451524a70eab30b2.jpg',
    price: 0,
    status: 'Sacred Pilgrimage',
    location: 'Sabaragamuwa Province',
    rating: 4.8,
    category: 'Adventure'
  },
  {
    id: 10,
    title: 'Dambulla Cave Temple',
    description: 'Complex of cave temples with ancient Buddhist murals and statues. Dating back to 1st century BC.',
    image: 'https://i.pinimg.com/1200x/c3/34/54/c33454bc2ee4b38aa27f678086b20e5b.jpg',
    price: 2500,
    status: 'UNESCO World Heritage',
    location: 'Central Province',
    rating: 4.7,
    category: 'Religious'
  }
];

// Mock users for authentication
const mockUsers = [
  { id: 1, name: 'Janith Shan', email: 'janiya@example.com', password: 'password123' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', password: 'password123' }
];

export const fetchDestinations = async () => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  return sriLankanDestinations;
};

export const authenticateUser = async (email, password) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 800));
  
  const user = mockUsers.find(u => u.email === email && u.password === password);
  
  if (user) {
    const { password: _, ...userWithoutPassword } = user;
    return {
      success: true,
      user: userWithoutPassword,
      message: 'Login successful'
    };
  } else {
    return {
      success: false,
      message: 'Invalid email or password'
    };
  }
};

export const registerUser = async (name, email, password) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 800));
  
  // Check if user already exists
  const existingUser = mockUsers.find(u => u.email === email);
  
  if (existingUser) {
    return {
      success: false,
      message: 'User with this email already exists'
    };
  }
  
  // Create new user
  const newUser = {
    id: mockUsers.length + 1,
    name,
    email,
    password
  };
  
  mockUsers.push(newUser);
  
  const { password: _, ...userWithoutPassword } = newUser;
  return {
    success: true,
    user: userWithoutPassword,
    message: 'Registration successful'
  };
};
