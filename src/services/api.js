import axios from 'axios';

// Mock API endpoints
const BASE_URL = 'https://dummyjson.com';

// Sri Lankan destinations data
const sriLankanDestinations = [
  {
    id: 1,
    title: 'Sigiriya Rock Fortress',
    description: 'Ancient rock fortress and palace ruins, one of Sri Lanka\'s most iconic landmarks. Climb 1,200 steps to reach the summit and witness breathtaking views.',
    image: 'https://images.unsplash.com/photo-1566552881560-0be862a7d2d2?w=400&h=300&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=400&h=300&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1587832103897-01da9e1dec71?w=400&h=300&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1580674684081-7617fbf3d745?w=400&h=300&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=400&h=300&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1549366021-9f761d040a94?w=400&h=300&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=300&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=300&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?w=400&h=300&fit=crop',
    price: 2500,
    status: 'UNESCO World Heritage',
    location: 'Central Province',
    rating: 4.7,
    category: 'Religious'
  }
];

// Mock users for authentication
const mockUsers = [
  { id: 1, name: 'John Doe', email: 'john@example.com', password: 'password123' },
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
