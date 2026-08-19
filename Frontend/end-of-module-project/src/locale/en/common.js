import { remove } from "vue";


export default {
  pageNotFound: {
    subtitle: "Oops! The page you're looking for doesn't exist.",
    backToHome: 'Back to Home'
  },
  nav: {
    home: 'Home',
    products: 'Products',
    yourOrder: 'Your Orders',
    signin: 'Sign In'
  },
  global: {
    back: 'back'
  },
  hero: {
    badge: 'New Season 2026',

    title: {
      line1: 'Style That',
      highlight: 'Speaks',
      line2: 'For You'
    },

    description:
      'Discover curated collections designed for the way you live — effortlessly modern, endlessly versatile.',

    buttons: {
      shopNow: 'Shop Now',
      lookbook: 'View Lookbook'
    }
  },
  products: {
    featuredProduct: 'Featured Products',
    viewAllProducts: 'View All',
  },
  promo: {
    limitedTimeOffer: 'Limited Time Offer',
    summerEssentials: 'Up to 40% Off',
    checkoutCode: 'Use code',
    payment: 'at payment',
    shopTheSale: 'Shop the sale'
  },
  productList: {
    allProduct: 'All Products',
    search: 'Search products...',
    category: {
      all: 'all',
      beauty: 'beauty',
      fragrances: 'fragrances',
      groceries: 'groceries',
      furniture: 'furniture'
    }
  },
  productDetail: {
    breadCrumps: {
      home: 'Home',
      beauty: 'Beauty',
      fragrances: 'Fragrances',
      groceries: 'Groceries',
      furniture: 'Furniture'
    },
    detail: {
      review: 'Review(s)',
      instock: 'In Stock',
      outofstock: 'Out of Stock',
      quantity: 'Quantity',
      addtocart: 'Add to Cart',
      buyNow: 'Buy Now'
    },
    productInfo: {
      productdetail: 'Product Detail',
      weight: 'Weight',
      dimensions: 'Dimensions',
      barcode: 'Barcode',
    },
    shipping: {
      shippingandreturn: 'Shipping & Return',
      shipping: 'Shipping',
      return: 'Return',
      warranty: 'Warranty',
    },
    customerReview: {
      review: 'Customer Review'
    }
  },
  yourOrder: {
    orderHistory: {
      history: 'Order History',
      yourOrders: 'Your Orders',
      title: 'Product you already checked out are stored here.',
      continueShopping: 'Continue Shopping',
    },
    status:{
      pending: 'Pending',
      delivered: 'Delivered',
      completed: 'Completed'
    },
    date: {
      placeOn: 'Place on',
      by: 'by'
    },
    total: 'Total',
    updateStatus: 'កែប្រែស្ថានភាពទំនិញ',
    items: 'Item(s)',
    orderedProduct:{
      quantity: 'Quantity',
      unitPrice: 'Unit Price',
    },
    shippingInfo: {
      shippingDetail: 'Shipping Detail',
      subTotal: 'Subtotal',
      shippingFee: 'Shipping Fee',
      tax: 'Tax',
      total: 'Total',
    }
  },
  yourCart: {
    yourCart: 'Your Cart',
    items: 'Item(s)',
    orderInfo:{
      each: 'Each',
      total: 'Total',
      remove: 'Remove',
    },
    checkoutInfo: {
      subtotal: 'Subtotal',
      vat: 'VAT',
      shipping: 'Shipping',
      total: 'Total',
      checkOut: 'Checkout',
      continueShopping: 'Continue Shopping',
    }
  },
  checkoutPage:{
    checkout: 'Checkout',
    subtitle: 'Order summary before confirming your purchase',
    checkoutProgress: 'Checkout Progress',
    subtitle: 'Complete shipping and review',
    currentStep: 'Current Step',
    pending: 'Pending',
    completed: 'Completed',
    label:{
      shipping: 'Shipping',
      payment: 'Payment',
      summary: 'Summary',
      confirmation: 'Confirmation'
    },
    next: 'Next',
    previous: 'Previous',


    step1:{
      shippingInfo: 'Shipping Info',
      subtitle: 'Enter delivery details before confirming your order',
      fullName: 'Full Name',
      enterFullName: 'Enter full name',
      email: 'Email',
      phoneNumber: 'Phone Number',
      address: 'Address',
      streetandhouse: 'Street and house number',
      city: 'City',
      phnompenh: 'Phnom Penh',
      postalCode: 'Postal Code',
    },
    step2:{
      paymentInfo: 'Payment Information',
      cardNumber: 'Card Number',
      expiryDate: 'Expiry Date',
      cardholderName: 'Cardholder Name',
    },
    step3: {
      completionHandler: 'Complete the shipping form to continue to the order confirmation step.',
      orderSummary: 'Order Summary',
      itemsInCart: 'items in your cart',
      unitPrice: 'Unit Price',
      subTotal: 'Subtotal',
      shippingFee: 'Shipping Fee',
      tax: 'Tax',
      total: 'Total',
      confirmOrder: 'Confirm Order',
    }
  },
  emptyCart: {
    title: 'Your cart is empty',
    subtitle: 'Add some items to your cart before proceeding to checkout.',
    continueShopping: 'Continue Shopping',
  }
};