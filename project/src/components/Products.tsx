import { Laptop, Cpu, HardDrive, Monitor, ShoppingCart } from 'lucide-react';

export default function Products() {
  const products = [
    {
      brand: 'Samsung',
      model: 'Galaxy Book3 Ultra',
      price: '$1,899',
      image: '/images/samsung.jpg',
      specs: {
        processor: 'Intel i9',
        ram: '32GB',
        storage: '1TB SSD',
      },
    },
    {
      brand: 'Apple',
      model: 'MacBook Air M2',
      price: '$1,199',
      image: '/images/apple.jpg',
      specs: {
        processor: 'Apple M2',
        ram: '8GB',
        storage: '256GB SSD',
      },
    },
    {
      brand: 'Lenovo',
      model: 'ThinkPad X1 Carbon',
      price: '$1,399',
      image: '/images/lenovo.jpg',
      specs: {
        processor: 'Intel i7',
        ram: '16GB',
        storage: '512GB SSD',
      },
    },
    {
      brand: 'HP',
      model: 'Spectre x360',
      price: '$1,299',
      image: '/images/hp.jpg',
      specs: {
        processor: 'Intel i7',
        ram: '16GB',
        storage: '1TB SSD',
      },
    },
    {
      brand: 'Dell',
      model: 'XPS 15',
      price: '$1,599',
      image: '/images/dell.jpg',
      specs: {
        processor: 'Intel i9',
        ram: '32GB',
        storage: '1TB SSD',
      },
    },
    {
      brand: 'Asus',
      model: 'TUF Gaming F15',
      price: '$1,799',
      image: '/images/asus.jpg',
      specs: {
        processor: 'AMD Ryzen 9',
        ram: '32GB',
        storage: '1TB SSD',
      },
    },
    {
      brand: 'Acer',
      model: 'Nitro 5',
      price: '$1,099',
      image: '/images/acer.jpg',
      specs: {
        processor: 'Intel i7',
        ram: '16GB',
        storage: '512GB SSD',
      },
    },
    {
      brand: 'Apple',
      model: 'MacBook Pro M3',
      price: '$1,999',
      image: '/images/apple-pro.jpg',
      specs: {
        processor: 'Apple M3 Pro',
        ram: '16GB',
        storage: '512GB SSD',
      },
    },
  ];

  return (
    <section id="products" className="min-h-screen px-4 py-20">
      <div className="max-w-7xl mx-auto w-full">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-block backdrop-blur-xl bg-white/10 border border-white/20 rounded-full px-6 py-2">
            <span className="text-sky-400 text-sm font-medium">Our Collection</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold">
            <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
              Premium
            </span>
            <br />
            <span className="bg-gradient-to-r from-pink-400 to-sky-400 bg-clip-text text-transparent">
              Laptop Selection
            </span>
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Explore our handpicked collection of high-performance laptops from the world's leading manufacturers.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <div
              key={index}
              className="group backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl overflow-hidden hover:bg-white/15 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-pink-500/30 hover:border-pink-500/50"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden bg-gradient-to-br from-slate-800 to-slate-900">
                <img
                  src={product.image}
                  alt={product.model}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 backdrop-blur-xl bg-white/20 border border-white/30 rounded-lg px-3 py-1">
                  <span className="text-white text-xs font-bold">{product.brand}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                {/* Title & Price */}
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{product.model}</h3>
                  <p className="text-2xl font-bold bg-gradient-to-r from-pink-400 to-sky-400 bg-clip-text text-transparent">
                    {product.price}
                  </p>
                </div>

                {/* Specs */}
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-white/70 text-sm">
                    <Cpu className="w-4 h-4 text-pink-400" />
                    <span>{product.specs.processor}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-white/70 text-sm">
                    <Monitor className="w-4 h-4 text-sky-400" />
                    <span>{product.specs.ram}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-white/70 text-sm">
                    <HardDrive className="w-4 h-4 text-purple-400" />
                    <span>{product.specs.storage}</span>
                  </div>
                </div>

                {/* Button */}
                <button className="w-full py-3 bg-gradient-to-r from-pink-500 to-sky-500 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-pink-500/50 transition-all duration-300 flex items-center justify-center space-x-2 group-hover:scale-105">
                  <ShoppingCart className="w-5 h-5" />
                  <span>Add to Cart</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="px-8 py-4 backdrop-blur-xl bg-white/10 border border-white/20 text-white rounded-xl font-medium hover:bg-white/20 transition-all duration-300 hover:scale-105 inline-flex items-center space-x-2">
            <Laptop className="w-5 h-5" />
            <span>View All Models</span>
          </button>
        </div>
      </div>
    </section>
  );
}
