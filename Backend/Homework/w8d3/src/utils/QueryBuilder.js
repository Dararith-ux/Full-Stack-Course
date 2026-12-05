class QueryBuilder {
  constructor(query, queryString) {
    this.query = query;
    this.queryString = queryString;
  }
  
  // Filter by exact match and range operators
  filter() {
    const queryObj = { ...this.queryString };
    
    // Remove pagination, sort, search fields
    const excludedFields = ['page', 'limit', 'sort', 'fields', 'search', 'cursor'];
    excludedFields.forEach(field => delete queryObj[field]);
    
    // Handle special filters
    if (queryObj.inStock === 'true') {
      queryObj.stock = { $gt: 0 };
      delete queryObj.inStock;
    }
    
    if (queryObj.onSale === 'true') {
      // Products with comparePrice > price
      this.query = this.query.where('comparePrice').exists(true).gt('price');
      delete queryObj.onSale;
    }
    
    if (queryObj.minPrice || queryObj.maxPrice) {
      const priceQuery = {};
      if (queryObj.minPrice) priceQuery.$gte = Number(queryObj.minPrice);
      if (queryObj.maxPrice) priceQuery.$lte = Number(queryObj.maxPrice);
      queryObj.price = priceQuery;
      delete queryObj.minPrice;
      delete queryObj.maxPrice;
    }
    
    if (queryObj.minRating) {
      queryObj['rating.average'] = { $gte: Number(queryObj.minRating) };
      delete queryObj.minRating;
    }
    
    if (queryObj.tags) {
      queryObj.tags = { $in: queryObj.tags.split(',').map(t => t.trim()) };
    }
    
    // Boolean filters
    if (queryObj.featured !== undefined) {
      queryObj.featured = queryObj.featured === 'true';
    }
    
    this.query = this.query.find(queryObj);
    return this;
  }
  
  // Search
  search() {
    if (this.queryString.search) {
      this.query = this.query.find({
        $text: { $search: this.queryString.search }
      });
    }
    return this;
  }
  
  // Sort
  sort() {
    if (this.queryString.sort) {
      const sortBy = this.queryString.sort.split(',').join(' ');
      this.query = this.query.sort(sortBy);
    } else {
      this.query = this.query.sort('-createdAt');
    }
    return this;
  }
  
  // Field selection
  limitFields() {
    if (this.queryString.fields) {
      const fields = this.queryString.fields.split(',').join(' ');
      this.query = this.query.select(fields);
    } else {
      this.query = this.query.select('-__v');
    }
    return this;
  }
  
  // Pagination
  paginate() {
    const page = parseInt(this.queryString.page) || 1;
    const limit = Math.min(parseInt(this.queryString.limit) || 20, 100);
    const skip = (page - 1) * limit;
    
    this.query = this.query.skip(skip).limit(limit);
    
    this.page = page;
    this.limit = limit;
    
    return this;
  }
  
  // Execute query
  async execute() {
    return await this.query;
  }
}

export default QueryBuilder;