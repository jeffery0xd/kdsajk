import React, { useEffect, useState } from 'react';
import AdminDiagnostics from '../components/AdminPage.diagnostics';
import { supabase } from '@/lib/supabase';

const DiagnosticPage: React.FC = () => {
  const [isTesting, setIsTesting] = useState(false);
  const [testResults, setTestResults] = useState<any>(null);
  const [bucketExists, setBucketExists] = useState<boolean | null>(null);
  const [filesCount, setFilesCount] = useState<number | null>(null);
  const [bannerSettingsAccess, setBannerSettingsAccess] = useState<boolean | null>(null);
  const [testError, setTestError] = useState<string | null>(null);

  const runTests = async () => {
    setIsTesting(true);
    setTestError(null);
    
    try {
      // 测试存储桶访问
      const { data: buckets, error: bucketsError } = await supabase
        .storage
        .listBuckets();
      
      if (bucketsError) {
        throw new Error(`存储桶访问失败: ${bucketsError.message}`);
      }
      
      // 检查product-images存储桶是否存在
      const productImagesBucket = buckets.find((b: any) => b.name === 'product-images');
      setBucketExists(!!productImagesBucket);
      
      if (productImagesBucket) {
        // 尝试列出存储桶中的文件
        const { data: files, error: filesError } = await supabase
          .storage
          .from('product-images')
          .list();
          
        if (filesError) {
          throw new Error(`无法列出存储桶文件: ${filesError.message}`);
        }
        
        setFilesCount(files.length);
      }
      
      // 测试数据表访问
      const { data: bannerData, error: bannerError } = await supabase
        .from('banner_settings')
        .select('*')
        .limit(1);
        
      if (bannerError) {
        throw new Error(`无法访问banner_settings表: ${bannerError.message}`);
      }
      
      setBannerSettingsAccess(true);
      setTestResults({
        buckets,
        bannerData
      });
    } catch (err: any) {
      setTestError(err.message);
      console.error("测试过程中发生错误:", err.message);
    } finally {
      setIsTesting(false);
    }
  };

  // 测试上传图片功能
  const testImageUpload = async () => {
    setIsTesting(true);
    setTestError(null);
    
    try {
      // 创建一个简单的SVG图片用于测试
      const svgContent = `
      <svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="300" fill="blue" />
        <text x="50%" y="50%" font-family="Arial" font-size="30" fill="white" text-anchor="middle" dominant-baseline="middle">
          测试图片
        </text>
      </svg>
      `;
      
      // 将SVG字符串转换为Blob
      const blob = new Blob([svgContent], { type: 'image/svg+xml' });
      const filename = `test-image-${Date.now()}.svg`;
      
      // 上传测试图片
      const { data, error } = await supabase
        .storage
        .from('product-images')
        .upload(`test/${filename}`, blob, {
          contentType: 'image/svg+xml',
          upsert: true
        });
      
      if (error) {
        throw new Error(`上传图片失败: ${error.message}`);
      }
      
      // 获取公共URL
      const { data: publicUrlData } = supabase
        .storage
        .from('product-images')
        .getPublicUrl(`test/${filename}`);
        
      setTestResults({
        ...testResults,
        uploadedImage: {
          path: data.path,
          publicUrl: publicUrlData.publicUrl
        }
      });
    } catch (err: any) {
      setTestError(err.message);
      console.error("上传图片测试失败:", err.message);
    } finally {
      setIsTesting(false);
    }
  };

  return (
    <div className="container mx-auto p-4 max-w-4xl">
      <h1 className="text-3xl font-bold mb-6">Supabase 诊断页面</h1>
      
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-bold mb-4">系统诊断</h2>
        <AdminDiagnostics />
      </div>
      
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-bold mb-4">功能测试</h2>
        
        <div className="space-y-4">
          <div className="flex space-x-4">
            <button 
              onClick={runTests} 
              disabled={isTesting} 
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md disabled:opacity-50"
            >
              {isTesting ? '测试中...' : '运行测试'}
            </button>
            
            <button 
              onClick={testImageUpload} 
              disabled={isTesting || bucketExists === false} 
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md disabled:opacity-50"
            >
              测试图片上传
            </button>
          </div>
          
          {testError && (
            <div className="bg-red-100 border border-red-300 text-red-700 px-4 py-3 rounded-md">
              <p className="font-bold">测试失败</p>
              <p>{testError}</p>
            </div>
          )}
          
          {bucketExists !== null && (
            <div className="bg-gray-100 border border-gray-300 p-4 rounded-md">
              <h3 className="font-bold mb-2">测试结果:</h3>
              
              <div className="space-y-2">
                <p>
                  <span className="font-medium">product-images 存储桶:</span> 
                  {bucketExists ? (
                    <span className="text-green-600 ml-2">存在 ✓</span>
                  ) : (
                    <span className="text-red-600 ml-2">不存在 ✗</span>
                  )}
                </p>
                
                {filesCount !== null && (
                  <p>
                    <span className="font-medium">存储桶文件数量:</span> 
                    <span className="ml-2">{filesCount}</span>
                  </p>
                )}
                
                {bannerSettingsAccess !== null && (
                  <p>
                    <span className="font-medium">banner_settings 表访问:</span> 
                    {bannerSettingsAccess ? (
                      <span className="text-green-600 ml-2">成功 ✓</span>
                    ) : (
                      <span className="text-red-600 ml-2">失败 ✗</span>
                    )}
                  </p>
                )}
              </div>
            </div>
          )}
          
          {testResults?.uploadedImage && (
            <div className="bg-gray-100 border border-gray-300 p-4 rounded-md">
              <h3 className="font-bold mb-2">图片上传测试:</h3>
              <p>
                <span className="font-medium">文件路径:</span> 
                <span className="ml-2">{testResults.uploadedImage.path}</span>
              </p>
              <p>
                <span className="font-medium">公共URL:</span> 
                <a 
                  href={testResults.uploadedImage.publicUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="ml-2 text-blue-600 hover:underline"
                >
                  {testResults.uploadedImage.publicUrl}
                </a>
              </p>
              <div className="mt-4">
                <img 
                  src={testResults.uploadedImage.publicUrl} 
                  alt="上传的测试图片" 
                  className="max-w-md rounded-md border border-gray-300" 
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DiagnosticPage;
