export interface PhoneDTO {
  _id: String;
  model: String;
  brandName: String;
  price: number;
  ram: Number;
  storage: Number;
  camera: String;
  imageSource: String;
  inStock: Number;
  searchTags: String[];

  // constructor(obj?: any) {
  //   obj = obj;
  //   this._id = obj._id || '';
  //   this.model = obj.model || '';
  //   this.brandName = obj.brandName || '';
  //   this.price = obj.price || 0;
  //   this.ram = obj.ram || 0;
  //   this.storage = obj.storage || 0;
  //   this.camera = obj.camera || '';
  //   this.imageSource = obj.imageSource || '';
  //   this.inStock = obj.inStock || 0;
  //   this.searchTags = obj.searchTags || [];
  // }
}