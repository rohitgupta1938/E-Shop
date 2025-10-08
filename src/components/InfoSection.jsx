import React from 'react';

const infoItems = [
    {
        id: 1,
        icon: '🚚',
        title: 'Free Shipping',
        description: 'Enjoy free shipping on all orders over $50.',
    },
    {
        id: 2,
        icon: '🔒',
        title: 'Secure Payment',
        description: 'All transactions are secured and encrypted.',
    },
    {
        id: 3,
        icon: '⏱️',
        title: 'Fast Delivery',
        description: 'Get your items delivered within 2-3 business days.',
    },
    {
        id: 4,
        icon: '💬',
        title: '24/7 Support',
        description: 'We’re here to help you anytime, day or night.',
    },
    {
        id: 5,
        icon: '💯',
        title: 'Quality Products',
        description: 'We offer only the best, top-rated items.',
    },
    {
        id: 6,
        icon: '🔄',
        title: 'Easy Returns',
        description: '30-day hassle-free returns on all items.',
    },
];

const InfoItems = () => {
    return (
        <div className=" py-12 bg-white text-center">
                <h2 className="text-3xl font-semibold text-gray-800 mb-10">Why Shop With Us?</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {infoItems.map((item) => (
                        <div
                            key={item.id}
                            className="bg-gray-50 border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition duration-300 cursor-pointer"
                        >
                            <div className="text-4xl mb-4">{item.icon}</div>
                            <div className="text-xl font-semibold text-gray-700 mb-2">{item.title}</div>
                            <div className="mt-2 text-sm text-gray-600">{item.description}</div>
                        </div>
                    ))}
                </div>
        </div>
    );
};

export default InfoItems;
