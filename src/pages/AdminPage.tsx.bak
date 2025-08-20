import React, { useState, useEffect } from 'react';
import { Product, Category } from '@/types';
import { supabase } from '@/lib/supabase';
import AdminDiagnostics from '../components/AdminPage.diagnostics';
import { Plus, Edit, Trash2, Upload, Save, X, Eye, Check, Download, ChevronDown, FileInput, Table, Tag } from 'lucide-react';

const AdminPage: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [uploadingImages, setUploadingImages] = useState(false);
  
  // SEO设置相关状态
  const [showSeoSettings, setShowSeoSettings] = useState(false);
  const [seoSettings, setSeoSettings] = useState({
    home_title: '',
    product_title_template: '',
    category_title_template: '',
    default_title: '',
    site_name: ''
  });
  
  // 批量操作相关状态
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [showBulkImport, setShowBulkImport] = useState(false);
  const [showBulkCategory, setShowBulkCategory] = useState(false);
  const [bulkCategoryId, setBulkCategoryId] = useState('');
  const [importFile, setImportFile] = useState<File | null>(null);
  const [importProgress, setImportProgress] = useState(0);
  const [importErrors, setImportErrors] = useState<string[]>([]);
  const [importSuccess, setImportSuccess] = useState(0);
  
  const [formData, setFormData] = useState({
    name: '',
    variant: '',
    price: '',
    description: '',
    category_id: '',
    buy_link: '',
    featured: false,
    is_pinned: false,
    images: [] as string[]
  });

  useEffect(() => {
    if (isAuthenticated) {
      fetchData();
    }
  }, [isAuthenticated]);

  const handleLogin = () => {
    if (password === '19961015') {
      setIsAuthenticated(true);
    } else {
      alert('密码错误');
    }
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      // Fetch products with pinned sorting
      const { data: productsData } = await supabase
        .from('products')
        .select('*')
        .order('is_pinned', { ascending: false })
        .order('created_at', { ascending: false });
      
      if (productsData) {
        setProducts(productsData);
      }

      // Fetch categories
      const { data: categoriesData } = await supabase
        .from('categories')
        .select('*')
        .order('name');
      
      if (categoriesData) {
        setCategories(categoriesData);
      }

      // Fetch SEO settings
      const { data: seoData } = await supabase
        .from('site_settings')
        .select('*');
      
      if (seoData) {
        const seoObj: any = {};
        seoData.forEach(setting => {
          seoObj[setting.setting_key] = setting.setting_value;
        });
        setSeoSettings(seoObj);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = async (files: FileList) => {
    if (!files || files.length === 0) return;
    
    setUploadingImages(true);
    const uploadedUrls: string[] = [];
    
    try {
      for (const file of Array.from(files)) {
        // Convert file to base64
        const base64Data = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result as string);
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });

        // Upload via edge function
        const { data, error } = await supabase.functions.invoke('product-image-upload', {
          body: {
            imageData: base64Data,
            fileName: file.name,
            adminPassword: '19961015'
          }
        });

        if (error) {
          console.error('Upload error:', error);
          alert(`上传失败: ${error.message}`);
          continue;
        }

        if (data?.data?.publicUrl) {
          uploadedUrls.push(data.data.publicUrl);
        }
      }
      
      // Add uploaded URLs to form data
      setFormData(prev => ({
        ...prev,
        images: [...prev.images, ...uploadedUrls]
      }));
      
    } catch (error) {
      console.error('Error uploading images:', error);
      alert('图片上传失败');
    } finally {
      setUploadingImages(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const productData = {
        name: formData.name,
        variant: formData.variant || null,
        price: parseFloat(formData.price),
        description: formData.description || null,
        category_id: formData.category_id ? parseInt(formData.category_id) : null,
        buy_link: formData.buy_link || null,
        featured: formData.featured,
        is_pinned: formData.is_pinned,
        images: formData.images.length > 0 ? formData.images : null,
        is_active: true,
        updated_at: new Date().toISOString()
      };

      if (editingProduct) {
        // Update existing product
        const { error } = await supabase
          .from('products')
          .update(productData)
          .eq('id', editingProduct.id);
        
        if (error) throw error;
        alert('产品更新成功');
      } else {
        // Create new product
        const { error } = await supabase
          .from('products')
          .insert([productData]);
        
        if (error) throw error;
        alert('产品创建成功');
      }
      
      // Reset form and fetch updated data
      resetForm();
      fetchData();
    } catch (error) {
      console.error('Error saving product:', error);
      alert('保存失败');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      variant: product.variant || '',
      price: product.price.toString(),
      description: product.description || '',
      category_id: product.category_id?.toString() || '',
      buy_link: product.buy_link || '',
      featured: product.featured || false,
      is_pinned: product.is_pinned || false,
      images: product.images || []
    });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('确定要删除这个产品吗？')) return;
    
    try {
      const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
      alert('产品删除成功');
      fetchData();
    } catch (error) {
      console.error('Error deleting product:', error);
      alert('删除失败');
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      variant: '',
      price: '',
      description: '',
      category_id: '',
      buy_link: '',
      featured: false,
      is_pinned: false,
      images: []
    });
    setEditingProduct(null);
    setShowForm(false);
  };

  // 切换产品置顶状态
  const togglePinProduct = async (productId: string, currentPinned: boolean) => {
    try {
      const { error } = await supabase
        .from('products')
        .update({ 
          is_pinned: !currentPinned,
          updated_at: new Date().toISOString()
        })
        .eq('id', productId);
      
      if (error) throw error;
      
      // 刷新产品列表
      fetchData();
    } catch (error) {
      console.error('Error toggling pin status:', error);
      alert('切换置顶状态失败');
    }
  };

  // 保存SEO设置
  const handleSaveSeoSettings = async () => {
    setLoading(true);
    try {
      // 更新所有SEO设置
      for (const [key, value] of Object.entries(seoSettings)) {
        const { error } = await supabase
          .from('site_settings')
          .update({ 
            setting_value: value,
            updated_at: new Date().toISOString()
          })
          .eq('setting_key', key);
        
        if (error) throw error;
      }
      
      alert('SEO设置保存成功');
      setShowSeoSettings(false);
    } catch (error) {
      console.error('Error saving SEO settings:', error);
      alert('保存SEO设置失败');
    } finally {
      setLoading(false);
    }
  };

  const removeImage = (index: number) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0,
    }).format(price);
  };
  
  // CSV 模板下载处理函数
  const handleTemplateDownload = () => {
    // 更新后的CSV模板，支持逗号分隔的多图片URL，包含WEBP格式示例
    const csvContent = 'name,variant,price,description,category_id,buy_link,featured,images\n' +
      'iPhone 15 Pro,高配版,999.99,最新款iPhone手机,1,https://example.com/buy/iphone15,true,"https://test.com/image1.webp,https://test.com/image2.png,https://test.com/image3.jpg"\n' +
      'MacBook Pro,M3芯片,1999.99,专业笔记本电脑,2,https://example.com/buy/macbook,false,"https://test.com/macbook1.webp,https://test.com/macbook2.png"';
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', '产品导入模板.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  // 批量删除处理函数
  const handleBulkDelete = async () => {
    if (selectedProducts.length === 0) return;
    
    if (!confirm(`确定要删除这 ${selectedProducts.length} 个产品吗？`)) return;
    
    setLoading(true);
    try {
      const { error } = await supabase
        .from('products')
        .delete()
        .in('id', selectedProducts);
      
      if (error) throw error;
      
      alert(`成功删除 ${selectedProducts.length} 个产品`);
      setSelectedProducts([]);
      fetchData();
    } catch (error) {
      console.error('Error bulk deleting products:', error);
      alert('批量删除失败');
    } finally {
      setLoading(false);
    }
  };
  
  // 批量修改分类处理函数
  const handleBulkUpdateCategory = async () => {
    if (selectedProducts.length === 0 || !bulkCategoryId) return;
    
    setLoading(true);
    try {
      const { error } = await supabase
        .from('products')
        .update({ category_id: parseInt(bulkCategoryId), updated_at: new Date().toISOString() })
        .in('id', selectedProducts);
      
      if (error) throw error;
      
      alert(`成功修改 ${selectedProducts.length} 个产品的分类`);
      setShowBulkCategory(false);
      fetchData();
    } catch (error) {
      console.error('Error bulk updating category:', error);
      alert('批量修改分类失败');
    } finally {
      setLoading(false);
    }
  };
  
  // 选择/取消选择单个产品
  const handleSelectProduct = (productId: string) => {
    setSelectedProducts(prev => {
      if (prev.includes(productId)) {
        return prev.filter(id => id !== productId);
      } else {
        return [...prev, productId];
      }
    });
  };
  
  // 全选/取消全选产品
  const handleSelectAllProducts = () => {
    if (selectedProducts.length === products.length) {
      // 如果已全选，则取消全选
      setSelectedProducts([]);
    } else {
      // 否则全选
      setSelectedProducts(products.map(product => product.id));
    }
  };
  
  // 导入文件变更处理函数
  const handleImportFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setImportFile(e.target.files[0]);
    }
  };
  
  // 批量导入处理函数
  const handleBulkImport = async () => {
    if (!importFile) return;
    
    setLoading(true);
    setImportProgress(0);
    setImportErrors([]);
    setImportSuccess(0);
    
    try {
      // 读取文件内容
      const fileText = await importFile.text();
      const lines = fileText.split('\n');
      const headers = lines[0].split(',');
      
      // 验证必填列是否存在
      const requiredColumns = ['name', 'price'];
      for (const col of requiredColumns) {
        if (!headers.includes(col)) {
          throw new Error(`CSV缺少必填列: ${col}`);
        }
      }
      
      // 处理每一行数据
      const totalRows = lines.length - 1; // 减去表头
      let successCount = 0;
      const errors: string[] = [];
      
      for (let i = 1; i < lines.length; i++) {
        if (!lines[i].trim()) continue; // 跳过空行
        
        try {
          // 解析CSV行
          const values = lines[i].split(',');
          const productData: Record<string, any> = {};
          
          // 映射CSV数据到产品字段
          headers.forEach((header, index) => {
            if (values[index]) {
              const cleanHeader = header.trim();
              
              // 特殊处理一些字段
              if (cleanHeader === 'price') {
                productData[cleanHeader] = parseFloat(values[index]);
              } else if (cleanHeader === 'category_id') {
                productData[cleanHeader] = parseInt(values[index]);
              } else if (cleanHeader === 'featured') {
                productData[cleanHeader] = values[index].toLowerCase() === 'true';
              } else if (cleanHeader === 'images') {
                // 处理图片URL数组 - 支持WEBP格式
                const imagesValue = values[index].replace(/"/g, '');
                // 分割URL，去除空白字符，过滤掉空值，验证URL格式
                const urls = imagesValue.split(',').map(url => url.trim()).filter(url => {
                  if (!url) return false; // 过滤空值
                  
                  // 简单验证URL格式
                  try {
                    new URL(url);
                    
                    // 验证文件扩展名，确保支持WEBP
                    const urlLower = url.toLowerCase();
                    const isValidImage = [".jpg", ".jpeg", ".png", ".gif", ".webp"].some(ext => urlLower.includes(ext));
                    
                    if (!isValidImage) {
                      errors.push(`第 ${i} 行: 图片URL "${url}" 不是支持的格式（支持JPG/JPEG/PNG/GIF/WEBP）`);
                      return false;
                    }
                    
                    return true;
                  } catch (e) {
                    // 将无效URL添加到错误列表
                    errors.push(`第 ${i} 行: 无效的图片URL "${url}"`);
                    return false;
                  }
                });
                
                productData[cleanHeader] = urls.length > 0 ? urls : null;
              } else {
                productData[cleanHeader] = values[index];
              }
            }
          });
          
          // 验证必填字段
          if (!productData.name) {
            throw new Error(`第 ${i} 行: 产品名称不能为空`);
          }
          if (isNaN(productData.price)) {
            throw new Error(`第 ${i} 行: 价格必须是数字`);
          }
          
          // 添加其他必要字段
          productData.is_active = true;
          productData.created_at = new Date().toISOString();
          productData.updated_at = new Date().toISOString();
          
          // 保存到数据库
          const { error } = await supabase
            .from('products')
            .insert([productData]);
          
          if (error) throw error;
          successCount++;
          
        } catch (error: any) {
          console.error(`Error importing row ${i}:`, error);
          errors.push(error.message || `第 ${i} 行导入失败`);
        }
        
        // 更新进度
        setImportProgress(Math.round(((i) / totalRows) * 100));
      }
      
      setImportSuccess(successCount);
      if (errors.length > 0) {
        setImportErrors(errors);
      }
      
      if (successCount > 0) {
        fetchData(); // 刷新产品列表
      }
      
    } catch (error: any) {
      console.error('Error in bulk import:', error);
      setImportErrors([error.message || '导入过程中发生错误']);
    } finally {
      setLoading(false);
      setImportProgress(100);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
          <h1 className="text-2xl font-bold text-center mb-6">管理员登录</h1>
          <div className="space-y-4">
            <input
              type="password"
              placeholder="请输入管理员密码"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#3483FA]"
              onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
            />
            <button
              onClick={handleLogin}
              className="btn-primary w-full py-3 font-medium"
            >
              登录
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-gray-900">产品管理系统</h1>
            <div className="flex space-x-3">
              <button
                onClick={() => {
                  resetForm();
                  setShowForm(true);
                }}
                className="btn-primary px-4 py-2 flex items-center space-x-2"
              >
                <Plus className="w-5 h-5" />
                <span>添加产品</span>
              </button>
              
              <button
                onClick={() => setShowSeoSettings(true)}
                className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 flex items-center space-x-2"
              >
                <Tag className="w-5 h-5" />
                <span>SEO设置</span>
              </button>
              
              <div className="relative group">
                <button
                  className="bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700 flex items-center space-x-2"
                  onClick={() => {}}
                >
                  <Table className="w-5 h-5" />
                  <span>批量操作</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
                <div className="absolute right-0 mt-1 w-56 bg-white rounded-md shadow-lg overflow-hidden z-10 hidden group-hover:block">
                  <div className="py-1">
                    <button
                      onClick={() => setShowBulkImport(true)}
                      className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 flex items-center space-x-2"
                    >
                      <FileInput className="w-4 h-4" />
                      <span>批量导入产品</span>
                    </button>
                    <button
                      onClick={() => setShowBulkCategory(true)}
                      className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 flex items-center space-x-2"
                      disabled={selectedProducts.length === 0}
                    >
                      <Tag className="w-4 h-4" />
                      <span>批量修改分类</span>
                    </button>
                    <a
                      href="/template.csv"
                      download="产品导入模板.csv"
                      onClick={handleTemplateDownload}
                      className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 flex items-center space-x-2"
                    >
                      <Download className="w-4 h-4" />
                      <span>下载导入模板</span>
                    </a>
                  </div>
                </div>
              </div>
              
              <button
                onClick={handleBulkDelete}
                disabled={selectedProducts.length === 0}
                className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
              >
                <Trash2 className="w-5 h-5" />
                <span>批量删除</span>
                {selectedProducts.length > 0 && <span>({selectedProducts.length})</span>}
              </button>
              
              <button
                onClick={() => setIsAuthenticated(false)}
                className="bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600"
              >
                退出登录
              </button>
            </div>
          </div>
        </div>

        {/* Product Form Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold">
                    {editingProduct ? '编辑产品' : '添加新产品'}
                  </h2>
                  <button
                    onClick={resetForm}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        产品名称 *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#3483FA]"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        变体/型号
                      </label>
                      <input
                        type="text"
                        value={formData.variant}
                        onChange={(e) => setFormData({ ...formData, variant: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#3483FA]"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        价格 (MXN) *
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        required
                        value={formData.price}
                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#3483FA]"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        分类
                      </label>
                      <select
                        value={formData.category_id}
                        onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#3483FA]"
                      >
                        <option value="">选择分类</option>
                        {categories.map((category) => (
                          <option key={category.id} value={category.id}>
                            {category.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      产品描述
                    </label>
                    <div className="relative border border-gray-300 rounded-md overflow-hidden focus-within:ring-2 focus-within:ring-[#3483FA]">
                      <div className="absolute top-0 left-0 h-full w-10 bg-gray-100 border-r border-gray-300 flex flex-col items-center pt-3 text-xs font-mono text-gray-500">
                        {formData.description.split('\n').map((_, i) => (
                          <div key={i} className="w-full text-right pr-2">{i + 1}</div>
                        ))}
                      </div>
                      <textarea
                        rows={Math.max(8, formData.description.split('\n').length)}
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        className="w-full pl-12 pr-4 py-3 bg-gray-50 font-mono text-sm focus:outline-none whitespace-pre resize-y min-h-[200px]"
                        style={{ lineHeight: '1.5', tabSize: 2 }}
                      />
                    </div>
                    <p className="mt-1 text-xs text-gray-400">
                      支持使用换行符和空格进行格式化
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      购买链接
                    </label>
                    <input
                      type="url"
                      value={formData.buy_link}
                      onChange={(e) => setFormData({ ...formData, buy_link: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#3483FA]"
                      placeholder="https://example.com/product"
                    />
                  </div>

                  <div className="space-y-3">
                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={formData.featured}
                        onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                        className="rounded border-gray-300"
                      />
                      <span className="text-sm font-medium text-gray-700">设为推荐产品</span>
                    </label>
                    
                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={formData.is_pinned}
                        onChange={(e) => setFormData({ ...formData, is_pinned: e.target.checked })}
                        className="rounded border-gray-300"
                      />
                      <span className="text-sm font-medium text-gray-700">置顶产品（显示在列表最前面）</span>
                    </label>
                  </div>

                  {/* Image Upload */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      产品图片
                    </label>
                    <div className="space-y-4">
                      <div className="flex items-center space-x-4">
                        <input
                          type="file"
                          multiple
                          accept="image/jpeg,image/png,image/webp,image/gif"
                          onChange={(e) => e.target.files && handleImageUpload(e.target.files)}
                          className="hidden"
                          id="image-upload"
                        />
                        <label
                          htmlFor="image-upload"
                          className="bg-gray-100 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-200 cursor-pointer flex items-center space-x-2"
                        >
                          <Upload className="w-5 h-5" />
                          <span>上传图片</span>
                        </label>
                        <p className="mt-1 text-xs text-gray-400">
                          支持JPG, PNG, WEBP, GIF格式
                        </p>
                        {uploadingImages && (
                          <span className="text-sm text-gray-600">上传中...</span>
                        )}
                      </div>
                      
                      {formData.images.length > 0 && (
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          {formData.images.map((image, index) => (
                            <div key={index} className="relative">
                              <img
                                src={image}
                                alt={`Product ${index + 1}`}
                                className="w-full h-24 object-cover rounded border"
                              />
                              <button
                                type="button"
                                onClick={() => removeImage(index)}
                                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600"
                              >
                                ×
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex space-x-4 pt-6">
                    <button
                      type="submit"
                      disabled={loading}
                      className="bg-[#3483FA] text-white px-6 py-3 rounded-md hover:bg-[#2968C8] flex items-center space-x-2 disabled:opacity-50"
                    >
                      <Save className="w-5 h-5" />
                      <span>{loading ? '保存中...' : '保存产品'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="bg-gray-500 text-white px-6 py-3 rounded-md hover:bg-gray-600"
                    >
                      取消
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* 批量导入模态框 */}
        {showBulkImport && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold">批量导入产品</h2>
                  <button
                    onClick={() => {
                      setShowBulkImport(false);
                      setImportFile(null);
                      setImportProgress(0);
                      setImportErrors([]);
                      setImportSuccess(0);
                    }}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
                
                <div className="space-y-6">
                  <div className="border-2 border-dashed border-gray-300 rounded-md p-6 text-center">
                    <input
                      type="file"
                      id="csv-file-input"
                      accept=".csv"
                      className="hidden"
                      onChange={handleImportFileChange}
                    />
                    <label
                      htmlFor="csv-file-input"
                      className="cursor-pointer block"
                    >
                      <Upload className="w-12 h-12 mx-auto text-gray-400" />
                      <p className="mt-2 text-sm text-gray-500">
                        点击或拖拽CSV文件到此处
                      </p>
                      <p className="mt-1 text-xs text-gray-400">
                        支持 .csv 格式
                      </p>
                      <p className="mt-1 text-xs text-gray-400">
                        支持图片格式: JPG, PNG, WEBP, GIF
                      </p>
                    </label>
                    {importFile && (
                      <div className="mt-4 text-left">
                        <p className="text-sm font-medium text-gray-700">
                          已选择文件: {importFile.name}
                        </p>
                      </div>
                    )}
                  </div>
                  
                  {importProgress > 0 && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>导入进度</span>
                        <span>{importProgress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <div
                          className="bg-[#3483FA] h-2.5 rounded-full"
                          style={{ width: `${importProgress}%` }}
                        ></div>
                      </div>
                    </div>
                  )}
                  
                  {importErrors.length > 0 && (
                    <div className="bg-red-50 border border-red-200 rounded-md p-4">
                      <h3 className="text-sm font-medium text-red-800 mb-2">导入过程中遇到以下问题:</h3>
                      <ul className="list-disc pl-5 text-xs text-red-700 space-y-1">
                        {importErrors.map((error, index) => (
                          <li key={index}>{error}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  {importSuccess > 0 && (
                    <div className="bg-green-50 border border-green-200 rounded-md p-4">
                      <p className="text-sm text-green-700">
                        成功导入 {importSuccess} 个产品
                      </p>
                    </div>
                  )}
                  
                  <div className="flex space-x-4 pt-6">
                    <button
                      onClick={handleBulkImport}
                      disabled={!importFile || loading}
                      className="bg-[#3483FA] text-white px-6 py-3 rounded-md hover:bg-[#2968C8] flex items-center space-x-2 disabled:opacity-50"
                    >
                      <Upload className="w-5 h-5" />
                      <span>{loading ? '导入中...' : '开始导入'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowBulkImport(false);
                        setImportFile(null);
                        setImportProgress(0);
                        setImportErrors([]);
                        setImportSuccess(0);
                      }}
                      className="bg-gray-500 text-white px-6 py-3 rounded-md hover:bg-gray-600"
                    >
                      取消
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {/* 批量分类模态框 */}
        {showBulkCategory && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg max-w-md w-full">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold">批量修改分类</h2>
                  <button
                    onClick={() => setShowBulkCategory(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      选择分类
                    </label>
                    <select
                      value={bulkCategoryId}
                      onChange={(e) => setBulkCategoryId(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#3483FA]"
                    >
                      <option value="">选择分类</option>
                      {categories.map((category) => (
                        <option key={category.id} value={category.id}>
                          {category.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="bg-gray-50 border border-gray-200 rounded-md p-4">
                    <p className="text-sm text-gray-700">
                      将修改 <span className="font-medium">{selectedProducts.length}</span> 个产品的分类
                    </p>
                  </div>
                  
                  <div className="flex space-x-4 pt-6">
                    <button
                      onClick={handleBulkUpdateCategory}
                      disabled={!bulkCategoryId || loading}
                      className="bg-[#3483FA] text-white px-6 py-3 rounded-md hover:bg-[#2968C8] flex items-center space-x-2 disabled:opacity-50"
                    >
                      <Save className="w-5 h-5" />
                      <span>{loading ? '保存中...' : '保存修改'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowBulkCategory(false)}
                      className="bg-gray-500 text-white px-6 py-3 rounded-md hover:bg-gray-600"
                    >
                      取消
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Products Table */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="p-6 border-b border-gray-200 flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-900">产品列表 ({products.length})</h2>
            <div className="flex items-center">
              <label className="flex items-center space-x-2 text-sm text-gray-600">
                <input
                  type="checkbox"
                  checked={products.length > 0 && selectedProducts.length === products.length}
                  onChange={handleSelectAllProducts}
                  className="rounded border-gray-300"
                />
                <span>全选</span>
              </label>
            </div>
          </div>
          
          {loading ? (
            <div className="p-8 text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#3483FA] mx-auto mb-4"></div>
              <p>加载中...</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-10">
                      选择
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      产品信息
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      价格
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      分类
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      状态
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      操作
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {products.map((product) => {
                    const category = categories.find(c => c.id === product.category_id);
                    return (
                      <tr key={product.id} className="hover:bg-gray-50">                      
                        <td className="px-6 py-4 whitespace-nowrap">
                          <input
                            type="checkbox"
                            checked={selectedProducts.includes(product.id)}
                            onChange={() => handleSelectProduct(product.id)}
                            className="rounded border-gray-300"
                          />
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center space-x-3">
                            <img
                              src={product.images?.[0] || '/api/placeholder/100/100'}
                              alt={product.name}
                              className="w-12 h-12 object-cover rounded"
                            />
                            <div>
                              <div className="text-sm font-medium text-gray-900">
                                {product.name}
                              </div>
                              {product.variant && (
                                <div className="text-sm text-gray-500">{product.variant}</div>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900">
                          {formatPrice(product.price)}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900">
                          {category?.name || '-'}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center space-x-2">
                            {product.is_active && (
                              <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded">
                                活跃
                              </span>
                            )}
                            {product.featured && (
                              <span className="px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 rounded">
                                推荐
                              </span>
                            )}
                            {product.is_pinned && (
                              <span className="px-2 py-1 text-xs font-medium bg-red-100 text-red-800 rounded">
                                置顶
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => togglePinProduct(product.id, product.is_pinned || false)}
                              className={`text-gray-400 hover:text-red-500 ${
                                product.is_pinned ? 'text-red-500' : ''
                              }`}
                              title={product.is_pinned ? '取消置顶' : '置顶产品'}
                            >
                              <Tag className="w-5 h-5" />
                            </button>
                            <button
                              onClick={() => {
                                const slug = `${product.name.toLowerCase().replace(/\s+/g, '-')}-${product.variant?.toLowerCase().replace(/\s+/g, '-') || ''}`;
                                window.open(`/product/${product.id}/${slug}`, '_blank');
                              }}
                              className="text-gray-400 hover:text-[#3483FA]"
                              title="查看产品"
                            >
                              <Eye className="w-5 h-5" />
                            </button>
                            <button
                              onClick={() => handleEdit(product)}
                              className="text-gray-400 hover:text-[#3483FA]"
                              title="编辑产品"
                            >
                              <Edit className="w-5 h-5" />
                            </button>
                            <button
                              onClick={() => handleDelete(product.id)}
                              className="text-gray-400 hover:text-red-500"
                              title="删除产品"
                            >
                              <Trash2 className="w-5 h-5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* SEO设置模态框 */}
        {showSeoSettings && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold">SEO设置</h2>
                  <button
                    onClick={() => setShowSeoSettings(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      首页标题
                    </label>
                    <input
                      type="text"
                      value={seoSettings.home_title}
                      onChange={(e) => setSeoSettings({ ...seoSettings, home_title: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#3483FA]"
                      placeholder="例：MercadoLibre México - Compra y vende en línea"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      产品详情页标题模板
                    </label>
                    <input
                      type="text"
                      value={seoSettings.product_title_template}
                      onChange={(e) => setSeoSettings({ ...seoSettings, product_title_template: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#3483FA]"
                      placeholder="例：{product_name} - {site_name}"
                    />
                    <p className="mt-1 text-xs text-gray-500">
                      可用变量：{'{product_name}'}, {'{site_name}'}
                    </p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      分类页标题模板
                    </label>
                    <input
                      type="text"
                      value={seoSettings.category_title_template}
                      onChange={(e) => setSeoSettings({ ...seoSettings, category_title_template: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#3483FA]"
                      placeholder="例：{category_name} - {site_name}"
                    />
                    <p className="mt-1 text-xs text-gray-500">
                      可用变量：{'{category_name}'}, {'{site_name}'}
                    </p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      默认标题（其他页面）
                    </label>
                    <input
                      type="text"
                      value={seoSettings.default_title}
                      onChange={(e) => setSeoSettings({ ...seoSettings, default_title: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#3483FA]"
                      placeholder="例：MercadoLibre México"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      网站名称
                    </label>
                    <input
                      type="text"
                      value={seoSettings.site_name}
                      onChange={(e) => setSeoSettings({ ...seoSettings, site_name: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#3483FA]"
                      placeholder="例：MercadoLibre México"
                    />
                  </div>
                  
                  <div className="bg-gray-50 border border-gray-200 rounded-md p-4">
                    <h4 className="font-medium text-gray-900 mb-2">预览示例：</h4>
                    <div className="space-y-1 text-sm text-gray-600">
                      <p><strong>首页：</strong> {seoSettings.home_title || '未设置'}</p>
                      <p><strong>产品页：</strong> {seoSettings.product_title_template.replace('{product_name}', 'iPhone 15 Pro').replace('{site_name}', seoSettings.site_name) || '未设置'}</p>
                      <p><strong>分类页：</strong> {seoSettings.category_title_template.replace('{category_name}', '手机数码').replace('{site_name}', seoSettings.site_name) || '未设置'}</p>
                    </div>
                  </div>
                  
                  <div className="flex space-x-4 pt-6">
                    <button
                      onClick={handleSaveSeoSettings}
                      disabled={loading}
                      className="bg-[#3483FA] text-white px-6 py-3 rounded-md hover:bg-[#2968C8] flex items-center space-x-2 disabled:opacity-50"
                    >
                      <Save className="w-5 h-5" />
                      <span>{loading ? '保存中...' : '保存设置'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowSeoSettings(false)}
                      className="bg-gray-500 text-white px-6 py-3 rounded-md hover:bg-gray-600"
                    >
                      取消
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPage;