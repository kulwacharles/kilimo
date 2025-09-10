import React, { useState,useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  FlatList,
  TextInput,
  SafeAreaView,
  StatusBar,
  Modal
} from 'react-native';
import { MaterialIcons, FontAwesome, Ionicons } from '@expo/vector-icons';
import Profile from '../Profile';
import MainContext from '../MainContext';
const AgricultureSupplies = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const {showProfile, setShowProfile }=useContext(MainContext);

  const user = {
    name: 'John Farmer',
    email: 'john@example.com',
    location: 'Nairobi, Kenya',
    avatar: require('../../assets/users/farmer-avatar.png')
  };

  const categories = [
    { id: '1', name: 'All' },
    { id: '2', name: 'Seeds' },
    { id: '3', name: 'Fertilizers' },
    { id: '4', name: 'Equipment' },
    { id: '5', name: 'Tools' }
  ];

const products = [
    {
      id: '1',
      name: 'Hybrid Maize Seeds',
      price: 12.99,
      category: 'Seeds',
      rating: 4.5,
      image: require('../../assets/supply/products/maize-seeds.jpg'),
      inStock: true
    },
    {
      id: '2',
      name: 'Organic Fertilizer 5kg',
      price: 8.50,
      category: 'Fertilizers',
      rating: 4.2,
      image: require('../../assets/supply/products/fertilizer.jpg'),
      inStock: true
    },
    {
      id: '3',
      name: 'Pruning Shears',
      price: 15.75,
      category: 'Tools',
      rating: 4.7,
      image: require('../../assets/supply/products/shears.jpg'),
      inStock: false
    },
    {
      id: '4',
      name: 'Spray Pump 5L',
      price: 32.99,
      category: 'Equipment',
      rating: 4.1,
      image: require('../../assets/supply/products/sprayer.jpg'),
      inStock: true
    },
    {
      id: '5',
      name: 'Wheat Seeds Premium',
      price: 9.99,
      category: 'Seeds',
      rating: 4.3,
      image: require('../../assets/supply/products/wheat-seeds.jpg'),
      inStock: true
    },
    {
      id: '6',
      name: 'Organic Pesticide',
      price: 14.25,
      category: 'Pesticides',
      rating: 4.0,
      image: require('../../assets/supply/products/pesticide.jpg'),
      inStock: true
    },
  ];

  const addToCart = (product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      return existing 
        ? prev.map(item => 
            item.id === product.id 
              ? {...item, quantity: item.quantity + 1} 
              : item
          )
        : [...prev, {...product, quantity: 1}];
    });
  };

  const removeFromCart = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id, newQty) => {
    if (newQty < 1) {
      removeFromCart(id);
      return;
    }
    setCartItems(prev => 
      prev.map(item => 
        item.id === id ? {...item, quantity: newQty} : item
      )
    );
  };

  const cartTotal = cartItems.reduce(
    (sum, item) => sum + (item.price * item.quantity), 0
  ).toFixed(2);

  const filteredProducts = activeCategory === 'All' 
    ? products.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : products.filter(p => 
        p.category === activeCategory && 
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
      );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor="#2E7D32" barStyle="light-content" />
      
      {/* Green Header Section */}
      <View style={styles.headerContainer}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Farm Supplies</Text>
          <View style={styles.headerIcons}>
            <TouchableOpacity 
              style={styles.cartIcon}
              onPress={() => setShowCart(true)}
            >
              <MaterialIcons name="shopping-cart" size={24} color="white" />
              {cartItems.length > 0 && (
                <View style={styles.cartBadge}>
                  <Text style={styles.cartBadgeText}>{cartItems.length}</Text>
                </View>
              )}
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setShowProfile(true)}>
              <Image source={user.avatar} style={styles.profileAvatar} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <MaterialIcons name="search" size={20} color="#666" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search supplies..."
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Categories */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categories}
        >
          {categories.map(category => (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.category,
                activeCategory === category.name && styles.activeCategory
              ]}
              onPress={() => setActiveCategory(category.name)}
            >
              <Text style={[
                styles.categoryText,
                activeCategory === category.name && styles.activeCategoryText
              ]}>
                {category.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Products Grid */}
      <FlatList
        data={filteredProducts}
        renderItem={({item}) => (
          <TouchableOpacity 
            style={styles.productCard}
            onPress={() => navigation.navigate('ProductDetails', { product: item })}
          >
            <Image source={item.image} style={styles.productImage} />
            <View style={styles.productInfo}>
              <Text style={styles.productName}>{item.name}</Text>
              <View style={styles.productFooter}>
                <Text style={styles.productPrice}>${item.price.toFixed(2)}</Text>
                <TouchableOpacity 
                  style={styles.addToCartBtn}
                  onPress={() => addToCart(item)}
                >
                  <MaterialIcons name="add-shopping-cart" size={18} color="white" />
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        )}
        keyExtractor={item => item.id}
        numColumns={2}
        contentContainerStyle={styles.productsContainer}
      />

      {/* Cart Modal */}
      <Modal visible={showCart} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Your Cart</Text>
              <TouchableOpacity onPress={() => setShowCart(false)}>
                <Ionicons name="close" size={24} color="#666" />
              </TouchableOpacity>
            </View>

            {cartItems.length === 0 ? (
              <View style={styles.emptyCart}>
                <MaterialIcons name="remove-shopping-cart" size={40} color="#ccc" />
                <Text style={styles.emptyCartText}>Your cart is empty</Text>
              </View>
            ) : (
              <>
                <FlatList
                  data={cartItems}
                  renderItem={({item}) => (
                    <View style={styles.cartItem}>
                      <Image source={item.image} style={styles.cartItemImage} />
                      <View style={styles.cartItemDetails}>
                        <Text style={styles.cartItemName}>{item.name}</Text>
                        <Text style={styles.cartItemPrice}>${item.price.toFixed(2)}</Text>
                        <View style={styles.quantityControls}>
                          <TouchableOpacity onPress={() => updateQuantity(item.id, item.quantity - 1)}>
                            <MaterialIcons name="remove" size={20} color="#2E7D32" />
                          </TouchableOpacity>
                          <Text style={styles.quantity}>{item.quantity}</Text>
                          <TouchableOpacity onPress={() => updateQuantity(item.id, item.quantity + 1)}>
                            <MaterialIcons name="add" size={20} color="#2E7D32" />
                          </TouchableOpacity>
                        </View>
                      </View>
                      <TouchableOpacity 
                        style={styles.removeItem}
                        onPress={() => removeFromCart(item.id)}
                      >
                        <MaterialIcons name="delete" size={20} color="#d32f2f" />
                      </TouchableOpacity>
                    </View>
                  )}
                  contentContainerStyle={styles.cartItems}
                />
                <View style={styles.cartTotal}>
                  <Text style={styles.totalText}>Total: ${cartTotal}</Text>
                  <TouchableOpacity 
                    style={styles.checkoutBtn}
                    onPress={() => {
                      setShowCart(false);
                      navigation.navigate('Checkout');
                    }}
                  >
                    <Text style={styles.checkoutText}>Checkout</Text>
                  </TouchableOpacity>
                </View>
              </>
            )}
          </View>
        </View>
      </Modal>

      {/* Profile Modal */}
     <Profile />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F5F5'
  },
  headerContainer: {
    backgroundColor: '#2E7D32',
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 16,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'white'
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  cartIcon: {
    marginRight: 20,
    position: 'relative'
  },
  cartBadge: {
    position: 'absolute',
    right: -6,
    top: -6,
    backgroundColor: '#d32f2f',
    borderRadius: 10,
    width: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center'
  },
  cartBadgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold'
  },
  profileAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: 'white',
    marginTop: 3
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 16
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 16,
    color: '#333'
  },
  categories: {
    paddingBottom: 8
  },
  category: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)'
  },
  activeCategory: {
    backgroundColor: 'white'
  },
  categoryText: {
    fontSize: 14,
    color: 'white'
  },
  activeCategoryText: {
    color: '#2E7D32',
    fontWeight: 'bold'
  },
  productsContainer: {
    padding: 16,
    paddingBottom: 80
  },
  productCard: {
    flex: 1,
    margin: 8,
    backgroundColor: 'white',
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2
  },
  productImage: {
    width: '100%',
    height: 120,
    resizeMode: 'cover'
  },
  productInfo: {
    padding: 12
  },
  productName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8
  },
  productFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  productPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2E7D32'
  },
  addToCartBtn: {
    backgroundColor: '#2E7D32',
    borderRadius: 20,
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center'
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end'
  },
  modalContent: {
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '80%',
    padding: 20
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333'
  },
  emptyCart: {
    alignItems: 'center',
    paddingVertical: 40
  },
  emptyCartText: {
    fontSize: 16,
    color: '#666',
    marginTop: 16
  },
  cartItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee'
  },
  cartItemImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 12
  },
  cartItemDetails: {
    flex: 1
  },
  cartItemName: {
    fontSize: 16,
    color: '#333',
    marginBottom: 4
  },
  cartItemPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 8
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  quantity: {
    marginHorizontal: 12,
    fontSize: 16,
    color: '#333'
  },
  removeItem: {
    padding: 8
  },
  cartItems: {
    paddingBottom: 20
  },
  cartTotal: {
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 16,
    marginTop: 8
  },
  totalText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 16
  },
  checkoutBtn: {
    backgroundColor: '#2E7D32',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center'
  },
  checkoutText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold'
  },
  profileContent: {
    alignItems: 'center'
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16
  },
  profileName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4
  },
  profileEmail: {
    fontSize: 16,
    color: '#666',
    marginBottom: 4
  },
  profileLocation: {
    fontSize: 16,
    color: '#2E7D32',
    marginBottom: 24
  },
  profileBtn: {
    width: '100%',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee'
  },
  profileBtnText: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center'
  },
  logoutBtn: {
    marginTop: 16,
    borderBottomWidth: 0
  },
  logoutText: {
    color: '#d32f2f'
  }
});

export default AgricultureSupplies;