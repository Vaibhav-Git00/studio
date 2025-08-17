# **App Name**: Tastebud Transit

## Core Features:

- User Authentication: Login/Signup page with dummy JWT or session-based auth. Uses a MongoDB database, though access is mocked for MVP. Credentials are not persisted or validated.
- Food Item Listing: Display a list of food items with name, image, price, and add-to-cart button, using a dummy JSON data source.
- Cart Management: Implement a cart system with add/remove items, show subtotal, tax, and final amount using React Context API for managing cart state.
- Discount Logic: Implement coupon logic at checkout: automatic 10% discount if the order total is over ₹1000.
- Payment Simulation: Integrate a dummy Razorpay Payment Gateway. Mock showing success/failure response.
- Delivery Partner Allocation: Implement delivery partner allocation with a 10-second delay loader and a tool powered by AI to randomly select and assign a delivery partner (from a small, hard-coded list of Indian names), each time a new order is created.
- Order Tracking UI: Display assigned partner name + map placeholder (dummy Google Map embed).

## Style Guidelines:

- Primary color: Vibrant coral (#FF7F50), evoking warmth, energy, and appetite.
- Background color: Light peach (#FAEBD7), a very desaturated version of the primary hue for a friendly, inviting backdrop.
- Accent color: Turquoise (#40E0D0), a cool, contrasting shade analogous to coral, providing a fresh highlight for key interactions.
- Font pairing: 'Poppins' (sans-serif) for headlines, paired with 'PT Sans' (sans-serif) for body text. Note: currently only Google Fonts are supported.
- Use food-related icons to represent food categories, cart actions, and payment methods.
- Design should be simple and slightly fancy, featuring food item cards, smooth buttons, and modals for checkout.
- Implement subtle animations when adding items to the cart and during the delivery partner allocation phase to enhance user experience.