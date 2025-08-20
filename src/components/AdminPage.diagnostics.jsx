import React, { useEffect } from 'react';
import { supabase } from '../lib/supabase';

const AdminDiagnostics = () => {
  useEffect(() => {
    async function runDiagnostics() {
      console.log("开始Supabase诊断...");
      
      // 检查环境变量
      console.log("环境变量检查:");
      console.log("SUPABASE_URL:", import.meta.env.VITE_SUPABASE_URL ? "已设置" : "未设置");
      console.log("SUPABASE_ANON_KEY:", import.meta.env.VITE_SUPABASE_ANON_KEY ? "已设置" : "未设置");
      
      try {
        // 检查当前会话
        const { data: { session }, error: sessionError } = await supabase.auth.getSession();
        
        if (sessionError) {
          console.error("获取会话失败:", sessionError.message);
        } else {
          console.log("会话状态:", session ? "已登录" : "未登录");
          if (session) {
            console.log("用户ID:", session.user.id);
            console.log("令牌过期时间:", new Date(session.expires_at * 1000).toLocaleString());
          }
        }
        
        // 测试存储桶访问
        console.log("测试存储桶访问...");
        const { data: buckets, error: bucketsError } = await supabase
          .storage
          .listBuckets();
          
        if (bucketsError) {
          console.error("无法列出存储桶:", bucketsError.message);
        } else {
          console.log("可用存储桶:", buckets.map(b => b.name).join(", "));
          
          // 检查product-images存储桶是否存在
          const productImagesBucket = buckets.find(b => b.name === 'product-images');
          console.log("product-images存储桶:", productImagesBucket ? "存在" : "不存在");
          
          if (productImagesBucket) {
            // 尝试列出存储桶中的文件
            const { data: files, error: filesError } = await supabase
              .storage
              .from('product-images')
              .list();
              
            if (filesError) {
              console.error("无法列出存储桶文件:", filesError.message);
            } else {
              console.log(`存储桶中有 ${files.length} 个文件`);
              console.log("文件列表:", files.map(f => f.name).join(", "));
            }
          }
        }
        
        // 测试数据表访问
        console.log("测试数据表访问...");
        const { data: bannerData, error: bannerError } = await supabase
          .from('banner_settings')
          .select('*')
          .limit(1);
          
        if (bannerError) {
          console.error("无法访问banner_settings表:", bannerError.message);
        } else {
          console.log("banner_settings表访问:", bannerData ? "成功" : "无数据");
          console.log("获取到的数据:", bannerData);
        }
      } catch (err) {
        console.error("诊断过程中发生错误:", err.message);
      }
      
      console.log("Supabase诊断完成");
    }
    
    runDiagnostics();
  }, []);
  
  return (
    <div className="p-4 bg-gray-100 rounded-lg">
      <h2 className="text-xl font-bold mb-4">Supabase 诊断</h2>
      <p>诊断信息已记录到控制台。请打开浏览器控制台查看详细信息。</p>
      <div className="mt-4">
        <p className="text-sm text-gray-600">提示: 按F12或右键点击页面并选择"检查"打开控制台</p>
      </div>
    </div>
  );
};

export default AdminDiagnostics;
