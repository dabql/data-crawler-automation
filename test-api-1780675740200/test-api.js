
import axios from 'axios';

async function testAPI() {
  const baseURL = process.env.API_BASE_URL || 'https://api.example.com';
  const token = process.env.API_TOKEN || '';

  try {
    // 测试1: 获取数据
    const response1 = await axios.get(`${baseURL}/users`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('✅ 测试1通过: 获取数据成功');
    console.log('返回数据:', JSON.stringify(response1.data, null, 2));

    // 测试2: 创建数据
    const response2 = await axios.post(`${baseURL}/users`, {
      name: '测试用户',
      email: 'test@example.com'
    }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('✅ 测试2通过: 创建数据成功');
    console.log('返回数据:', JSON.stringify(response2.data, null, 2));

    // 测试3: 更新数据
    const userId = response2.data.id;
    const response3 = await axios.put(`${baseURL}/users/${userId}`, {
      name: '更新后的用户'
    }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('✅ 测试3通过: 更新数据成功');

    // 测试4: 删除数据
    const response4 = await axios.delete(`${baseURL}/users/${userId}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('✅ 测试4通过: 删除数据成功');

    console.log('\n🎉 所有测试通过！');
  } catch (error) {
    console.error('❌ 测试失败:', error.message);
    console.error('错误详情:', error.response?.data || error);
    process.exit(1);
  }
}

testAPI();
