import React, { useState, useEffect, useMemo } from 'react';
import {
  LayoutDashboard,
  Package,
  Store,
  AlertTriangle,
  Database,
  BrainCircuit,
  RefreshCw,
  CheckCircle2,
  XCircle,
  Clock,
  QrCode,
  TrendingUp,
  ShoppingCart,
  Send,
  X,
  Search,
  MapPin,
  Calendar,
  Award,
  Layers,
  Activity,
  Menu
} from 'lucide-react';

// Dữ liệu mẫu ban đầu cho các lô nông sản
const INITIAL_PRODUCTS = [
  {
    id: 'NS001',
    sku: 'VAI-THIEU-5KG',
    name: 'Vải thiều Lục Ngạn (Loại 1)',
    origin: 'HTX Lục Ngạn, Bắc Giang',
    harvestDate: '17/12/2026',
    certification: 'VietGAP & OCOP 4 sao',
    channel: 'TikTok Shop',
    price: 220000,
    stock: 8,
    maxStock: 100,
    sold: 92,
    returnRate: 1.2,
    status: 'RISK', // NORMAL, RISK, CRITICAL, OFFLINE
    aiSelloutProb: 94.2,
    aiReturnRisk: 5.8,
    aiRecommendation: 'Thu hái gấp thêm 50 thùng cho phiên live tối nay'
  },
  {
    id: 'NS002',
    sku: 'CAM-CP-3KG',
    name: 'Cam Cao Phong Hòa Bình',
    origin: 'HTX Nông sản Cao Phong',
    harvestDate: '16/12/2026',
    certification: 'VietGAP',
    channel: 'Shopee',
    price: 165000,
    stock: 42,
    maxStock: 120,
    sold: 78,
    returnRate: 9.5,
    status: 'CRITICAL',
    aiSelloutProb: 41.5,
    aiReturnRisk: 88.4,
    aiRecommendation: 'Kiểm tra lại khâu đóng gói xốp lưới & đơn vị vận chuyển'
  },
  {
    id: 'NS003',
    sku: 'CHE-TN-500G',
    name: 'Chè Tân Cương Thái Nguyên',
    origin: 'HTX Chè Hảo Đạt, Thái Nguyên',
    harvestDate: '15/12/2026',
    certification: 'OCOP 5 sao',
    channel: 'TikTok Shop',
    price: 350000,
    stock: 64,
    maxStock: 100,
    sold: 36,
    returnRate: 0.8,
    status: 'NORMAL',
    aiSelloutProb: 28.4,
    aiReturnRisk: 4.1,
    aiRecommendation: 'Duy trì mức tồn kho ổn định, có thể ghép combo quà Tết'
  },
  {
    id: 'NS004',
    sku: 'GAO-ST25-5KG',
    name: 'Gạo đặc sản ST25 Sóc Trăng',
    origin: 'HTX Nông nghiệp Sóc Trăng',
    harvestDate: '10/12/2026',
    certification: 'GlobalGAP',
    channel: 'Postmart/Buudien.vn',
    price: 195000,
    stock: 112,
    maxStock: 150,
    sold: 38,
    returnRate: 0.5,
    status: 'NORMAL',
    aiSelloutProb: 18.0,
    aiReturnRisk: 2.3,
    aiRecommendation: 'Ổn định, đẩy mạnh Flash Sale trên sàn Postmart'
  },
  {
    id: 'NS005',
    sku: 'MAT-ONG-1L',
    name: 'Mật ong rừng Sơn La nguyên chất',
    origin: 'HTX Ong mật Mộc Châu',
    harvestDate: '12/12/2026',
    certification: 'OCOP 4 sao',
    channel: 'TikTok Shop',
    price: 290000,
    stock: 6,
    maxStock: 60,
    sold: 54,
    returnRate: 1.0,
    status: 'RISK',
    aiSelloutProb: 96.5,
    aiReturnRisk: 3.5,
    aiRecommendation: 'Sắp cháy hàng trong 45 phút tới, cần bổ sung lô mới'
  },
  {
    id: 'NS006',
    sku: 'BUOI-DIEN-5Q',
    name: 'Bưởi Diễn ngọt lâu năm',
    origin: 'Nhà vườn Phúc Diễn, Hà Nội',
    harvestDate: '16/12/2026',
    certification: 'VietGAP',
    channel: 'Shopee',
    price: 250000,
    stock: 0,
    maxStock: 80,
    sold: 80,
    returnRate: 1.8,
    status: 'OFFLINE',
    aiSelloutProb: 100.0,
    aiReturnRisk: 0.0,
    aiRecommendation: 'Đã bán hết lô, tạm ẩn giỏ hàng chờ thu hoạch đợt 2'
  },
  {
    id: 'NS007',
    sku: 'NA-CHI-LANG-3KG',
    name: 'Na dai Chi Lăng Lạng Sơn',
    origin: 'HTX Chi Lăng, Lạng Sơn',
    harvestDate: '17/12/2026',
    certification: 'VietGAP & OCOP 4 sao',
    channel: 'TikTok Shop',
    price: 185000,
    stock: 55,
    maxStock: 100,
    sold: 45,
    returnRate: 2.1,
    status: 'NORMAL',
    aiSelloutProb: 52.3,
    aiReturnRisk: 11.2,
    aiRecommendation: 'Tương tác livestream tốt, ưu tiên giao nhanh trong 24h'
  },
  {
    id: 'NS008',
    sku: 'MIT-SAY-500G',
    name: 'Mít sấy giòn chân không',
    origin: 'HTX Chế biến nông sản Bắc Ninh',
    harvestDate: '14/12/2026',
    certification: 'OCOP 3 sao',
    channel: 'Postmart/Buudien.vn',
    price: 120000,
    stock: 85,
    maxStock: 120,
    sold: 35,
    returnRate: 0.4,
    status: 'NORMAL',
    aiSelloutProb: 22.1,
    aiReturnRisk: 3.0,
    aiRecommendation: 'Phù hợp bán kèm combo với Chè Tân Cương'
  }
];

const INITIAL_ORDERS = [
  { id: 'ORD-8821', product: 'Vải thiều Lục Ngạn (Loại 1)', channel: 'TikTok Shop', customer: 'Nguyễn Minh Anh', qty: 2, total: 440000, status: 'CHO_XAC_NHAN', time: '23:14:02' },
  { id: 'ORD-8820', product: 'Mật ong rừng Sơn La nguyên chất', channel: 'TikTok Shop', customer: 'Trần Đức Huy', qty: 1, total: 290000, status: 'DANG_GIAO', time: '23:13:55' },
  { id: 'ORD-8819', product: 'Cam Cao Phong Hòa Bình', channel: 'Shopee', customer: 'Lê Thu Hà', qty: 3, total: 495000, status: 'HOAN_DON', time: '23:13:41' },
  { id: 'ORD-8818', product: 'Chè Tân Cương Thái Nguyên', channel: 'TikTok Shop', customer: 'Phạm Văn Nam', qty: 1, total: 350000, status: 'HOAN_THANH', time: '23:13:20' },
  { id: 'ORD-8817', product: 'Gạo đặc sản ST25 Sóc Trăng', channel: 'Postmart/Buudien.vn', customer: 'Hoàng Thị Lan', qty: 2, total: 390000, status: 'DANG_GIAO', time: '23:12:58' },
  { id: 'ORD-8816', product: 'Na dai Chi Lăng Lạng Sơn', channel: 'TikTok Shop', customer: 'Đỗ Quang Dũng', qty: 2, total: 370000, status: 'CHO_XAC_NHAN', time: '23:12:40' },
];

const CUSTOMERS = ['Nguyễn Văn Tuấn', 'Trần Thị Mai', 'Lê Hoàng Long', 'Phạm Ngọc Ánh', 'Bùi Đức Anh', 'Vũ Thị Hằng', 'Ngô Văn Hùng', 'Đặng Thu Thảo'];
const CHANNELS = ['TikTok Shop', 'Shopee', 'Postmart/Buudien.vn'];

function formatVND(amount) {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
}

// Component tạo mã QR giả lập dạng SVG sắc nét
function FakeQRCode({ code }) {
  const size = 21;
  const cells = useMemo(() => {
    let seed = 0;
    for (let i = 0; i < code.length; i++) seed += code.charCodeAt(i) * (i + 1);
    const grid = [];
    for (let r = 0; r < size; r++) {
      const row = [];
      for (let c = 0; c < size; c++) {
        const isTopLeft = r < 7 && c < 7;
        const isTopRight = r < 7 && c >= size - 7;
        const isBottomLeft = r >= size - 7 && c < 7;
        if (isTopLeft || isTopRight || isBottomLeft) {
          const lr = r >= size - 7 ? r - (size - 7) : r;
          const lc = c >= size - 7 ? c - (size - 7) : c;
          const border = lr === 0 || lr === 6 || lc === 0 || lc === 6;
          const inner = lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4;
          row.push(border || inner);
        } else {
          seed = (seed * 9301 + 49297) % 233280;
          row.push((seed / 233280) > 0.48);
        }
      }
      grid.push(row);
    }
    return grid;
  }, [code]);

  return (
    <div className="bg-white p-3 rounded-xl border border-slate-200 inline-block shadow-sm">
      <svg width="168" height="168" viewBox={`0 0 ${size} ${size}`} shapeRendering="crispEdges">
        <rect width={size} height={size} fill="#ffffff" />
        {cells.map((row, r) =>
          row.map((val, c) =>
            val ? <rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" fill="#0f172a" /> : null
          )
        )}
      </svg>
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [channelFilter, setChannelFilter] = useState('ALL');
  const [qrModalProduct, setQrModalProduct] = useState(null);
  const [telegramModalOpen, setTelegramModalOpen] = useState(false);
  const [conversionRate, setConversionRate] = useState(6.8);
  const [liveRevenue, setLiveRevenue] = useState(148650000);

  // Đồng hồ thời gian thực mỗi giây
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Hàm mô phỏng cập nhật dữ liệu mới
  const refreshLiveData = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      const randProduct = products[Math.floor(Math.random() * 5)];
      const randCustomer = CUSTOMERS[Math.floor(Math.random() * CUSTOMERS.length)];
      const randQty = Math.floor(Math.random() * 3) + 1;
      const isReturn = Math.random() < 0.12;
      const nowStr = new Date().toLocaleTimeString('vi-VN', { hour12: false });
      const newOrderId = `ORD-${Math.floor(8822 + Math.random() * 1000)}`;
      const newTotal = randProduct.price * randQty;

      const newOrder = {
        id: newOrderId,
        product: randProduct.name,
        channel: randProduct.channel,
        customer: randCustomer,
        qty: randQty,
        total: newTotal,
        status: isReturn ? 'HOAN_DON' : Math.random() > 0.4 ? 'CHO_XAC_NHAN' : 'HOAN_THANH',
        time: nowStr
      };

      setOrders(prev => [newOrder, ...prev.slice(0, 24)]);
      if (!isReturn) {
        setLiveRevenue(prev => prev + newTotal);
      }
      setConversionRate(prev => {
        const delta = (Math.random() - 0.45) * 0.2;
        return Number(Math.max(4.5, Math.min(9.5, prev + delta)).toFixed(2));
      });
      setLastUpdated(new Date());
      setIsRefreshing(false);
    }, 350);
  };

  // Tự động cập nhật mỗi 5 giây giống hệ thống Smart Factory
  useEffect(() => {
    const autoInterval = setInterval(() => {
      refreshLiveData();
    }, 5000);
    return () => clearInterval(autoInterval);
  }, [products]);

  // Tính toán các chỉ số KPI tổng quan (quy đổi tỉ lệ lên 50 lô nông sản theo đề bài)
  const alertsList = useMemo(() => {
    return products.filter(p => p.status === 'RISK' || p.status === 'CRITICAL');
  }, [products]);

  const counts = {
    total: 50,
    live: 49,
    normal: 45,
    risk: products.filter(p => p.status === 'RISK').length,
    critical: products.filter(p => p.status === 'CRITICAL').length,
    offline: products.filter(p => p.status === 'OFFLINE').length,
  };

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchSearch =
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.origin.toLowerCase().includes(searchTerm.toLowerCase());
      const matchChannel = channelFilter === 'ALL' || p.channel === channelFilter;
      return matchSearch && matchChannel;
    });
  }, [products, searchTerm, channelFilter]);

  const pageMeta = {
    overview: {
      title: 'Tổng quan hệ thống',
      desc: 'Theo dõi 50 lô nông sản cấu hình, tình trạng tồn kho và cảnh báo livestream theo dữ liệu API.'
    },
    products: {
      title: 'Giám sát gian hàng & sản phẩm',
      desc: 'Quản lý danh sách nông sản, số lượng tồn kho và mã QR truy xuất nguồn gốc VietGAP / OCOP.'
    },
    channels: {
      title: 'Kênh bán hàng',
      desc: 'Thống kê doanh thu, đơn hàng và tỷ lệ hoàn đơn theo từng sàn thương mại điện tử.'
    },
    alerts: {
      title: 'Cảnh báo hệ thống',
      desc: 'Danh sách các lô nông sản sắp hết hàng hoặc có dấu hiệu tăng tỷ lệ hoàn đơn bất thường.'
    },
    orders: {
      title: 'Dữ liệu đơn hàng nhận được',
      desc: 'Luồng đơn hàng thời gian thực từ các phiên livestream, tự động làm mới mỗi 5 giây.'
    },
    ai: {
      title: 'Phân tích AI (Random Forest)',
      desc: 'Dự đoán xác suất cháy hàng trong 2 giờ tới và cảnh báo rủi ro hoàn đơn cho từng sản phẩm.'
    }
  };

  const renderStatusBadge = (status) => {
    switch (status) {
      case 'NORMAL':
        return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>Đủ hàng · An toàn</span>;
      case 'RISK':
        return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200"><span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>Sắp hết hàng</span>;
      case 'CRITICAL':
        return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-red-50 text-red-700 border border-red-200"><span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>Cảnh báo hoàn đơn</span>;
      default:
        return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-600 border border-slate-200"><span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>Ngừng bán</span>;
    }
  };

  const renderOrderStatus = (status) => {
    switch (status) {
      case 'CHO_XAC_NHAN':
        return <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">Chờ xác nhận</span>;
      case 'DANG_GIAO':
        return <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200">Đang giao hàng</span>;
      case 'HOAN_THANH':
        return <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">Hoàn thành</span>;
      case 'HOAN_DON':
        return <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-red-50 text-red-700 border border-red-200">Hoàn / Hủy đơn</span>;
      default:
        return null;
    }
  };

  const NavItem = ({ id, icon: Icon, label, badge }) => {
    const active = activeTab === id;
    return (
      <button
        onClick={() => {
          setActiveTab(id);
          setMobileMenuOpen(false);
        }}
        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
          active
            ? 'bg-blue-50 text-blue-700 shadow-xs'
            : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
        }`}
      >
        <div className="flex items-center gap-3">
          <Icon className={`w-4 h-4 ${active ? 'text-blue-600' : 'text-slate-400'}`} />
          <span>{label}</span>
        </div>
        {badge > 0 && (
          <span className="px-2 py-0.5 text-xs font-bold rounded-full bg-red-100 text-red-600">
            {badge}
          </span>
        )}
      </button>
    );
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex font-sans">
      {/* Overlay cho mobile */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-slate-900/30 z-30 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* SIDEBAR BÊN TRÁI (Giống phong cách SMART FACTORY) */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-white border-r border-slate-200 flex flex-col justify-between transition-transform duration-200 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-4">
          {/* Logo thương hiệu */}
          <div className="flex items-center gap-3 px-1 pb-5 border-b border-slate-100">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-lg shadow-sm shrink-0">
              A
            </div>
            <div className="min-w-0">
              <div className="font-bold text-slate-900 tracking-tight leading-tight text-sm">
                AGRI DIGITAL
              </div>
              <div className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase mt-0.5">
                ECOMMERCE & LIVESTREAM
              </div>
            </div>
          </div>

          {/* Hộp trạng thái hệ thống màu xanh lá nhạt */}
          <div className="mt-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-700">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              HỆ THỐNG GIÁM SÁT
            </div>
            <p className="text-[11px] text-emerald-600 mt-1">
              Tự động cập nhật mỗi 5 giây.
            </p>
          </div>

          {/* Nhóm menu GIÁM SÁT */}
          <div className="mt-6">
            <div className="px-3 mb-2 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Giám sát
            </div>
            <nav className="space-y-1">
              <NavItem id="overview" icon={LayoutDashboard} label="Tổng quan" />
              <NavItem id="products" icon={Package} label="Gian hàng & Sản phẩm" />
              <NavItem id="channels" icon={Store} label="Kênh bán hàng" />
              <NavItem id="alerts" icon={AlertTriangle} label="Cảnh báo" badge={alertsList.length} />
            </nav>
          </div>

          {/* Nhóm menu DỮ LIỆU */}
          <div className="mt-6">
            <div className="px-3 mb-2 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Dữ liệu
            </div>
            <nav className="space-y-1">
              <NavItem id="orders" icon={Database} label="Dữ liệu đơn hàng" />
              <NavItem id="ai" icon={BrainCircuit} label="Phân tích AI" />
            </nav>
          </div>
        </div>

        {/* Footer Sidebar */}
        <div className="p-4 border-t border-slate-100 text-center">
          <div className="text-[11px] font-semibold text-slate-500">Tác giả: Ngô Văn Sâm</div>
          <div className="text-[10px] text-slate-400 uppercase tracking-wider mt-0.5">
            AGRI DIGITAL MONITORING
          </div>
        </div>
      </aside>

      {/* KHU VỰC NỘI DUNG CHÍNH */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* HEADER PHÍA TRÊN */}
        <header className="bg-white border-b border-slate-200 px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4 sticky top-0 z-20">
          <div className="flex items-center gap-3 min-w-0">
            <button
              className="lg:hidden p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-bold text-slate-900 truncate">
                {pageMeta[activeTab].title}
              </h1>
              <p className="text-xs text-slate-500 hidden sm:block truncate">
                Hệ thống chuyển đổi số tiêu thụ nông sản qua sàn TMĐT & livestream
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden md:flex flex-col items-end">
              <span className="text-xs font-bold text-slate-800">
                {currentTime.toLocaleDateString('vi-VN')}
              </span>
              <span className="text-[11px] font-mono text-slate-500">
                {currentTime.toLocaleTimeString('vi-VN', { hour12: false })}
              </span>
            </div>
            <div className="w-9 h-9 rounded-full bg-blue-50 text-blue-700 font-bold text-xs flex items-center justify-center border border-blue-100">
              NS
            </div>
          </div>
        </header>

        {/* NỘI DUNG TỪNG TRANG */}
        <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto">
          {/* Breadcrumb + API status + Nút làm mới */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <div className="text-xs text-slate-500 mb-1">
                Agri Digital <span className="mx-1">/</span>
                <span className="text-slate-800 font-medium">{pageMeta[activeTab].title}</span>
              </div>
              <p className="text-sm text-slate-500">{pageMeta[activeTab].desc}</p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-medium text-emerald-700 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                Đã kết nối API
              </div>
              <button
                onClick={refreshLiveData}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-[0.99] text-white text-xs sm:text-sm font-semibold shadow-sm transition-all"
              >
                <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                Làm mới dữ liệu
              </button>
            </div>
          </div>

          {/* 1. TRANG TỔNG QUAN */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Hàng thẻ KPI */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
                <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
                  <div className="flex items-start justify-between">
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">Tổng lô nông sản</span>
                    <div className="p-2 rounded-lg bg-blue-50 text-blue-600">
                      <Layers className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-slate-900 mt-3">{counts.total}</div>
                  <div className="text-[11px] text-slate-400 mt-1">Tổng số lô được cấu hình</div>
                </div>

                <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
                  <div className="flex items-start justify-between">
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">Đang bán Live</span>
                    <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600">
                      <Activity className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-slate-900 mt-3">{counts.live}</div>
                  <div className="text-[11px] text-slate-400 mt-1">Lô đã gắn giỏ hàng phiên live</div>
                </div>

                <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
                  <div className="flex items-start justify-between">
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">Sắp hết hàng</span>
                    <div className="p-2 rounded-lg bg-amber-50 text-amber-600">
                      <AlertTriangle className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-amber-600 mt-3">{counts.risk}</div>
                  <div className="text-[11px] text-slate-400 mt-1">Cần bổ sung kho gấp</div>
                </div>

                <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
                  <div className="flex items-start justify-between">
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">Cảnh báo hoàn đơn</span>
                    <div className="p-2 rounded-lg bg-red-50 text-red-600">
                      <XCircle className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-red-600 mt-3">{counts.critical}</div>
                  <div className="text-[11px] text-slate-400 mt-1">Tỷ lệ hoàn vượt ngưỡng</div>
                </div>

                <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
                  <div className="flex items-start justify-between">
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">Doanh thu Live</span>
                    <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600">
                      <ShoppingCart className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-lg font-bold text-slate-900 mt-3 truncate">{formatVND(liveRevenue)}</div>
                  <div className="text-[11px] text-emerald-600 font-medium mt-1">+12,4% so với phiên trước</div>
                </div>

                <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
                  <div className="flex items-start justify-between">
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">Tỷ lệ chuyển đổi</span>
                    <div className="p-2 rounded-lg bg-cyan-50 text-cyan-600">
                      <TrendingUp className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-slate-900 mt-3">{conversionRate}%</div>
                  <div className="text-[11px] text-slate-400 mt-1">Chỉ số CR phiên hiện tại</div>
                </div>
              </div>

              {/* Phía dưới chia 2 cột */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Cột trái: Phân bổ trạng thái */}
                <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-base font-bold text-slate-900">Phân bổ trạng thái lô nông sản</h2>
                      <p className="text-xs text-slate-500 mt-0.5">Đối chiếu từng nhóm với tổng cấu hình 50 lô nông sản.</p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold">
                      50 lô hàng
                    </span>
                  </div>

                  <div className="space-y-5">
                    <div>
                      <div className="flex justify-between text-xs font-medium mb-1.5">
                        <span className="text-slate-700">ĐỦ HÀNG — An toàn</span>
                        <span className="font-bold text-slate-900">{counts.normal}/50</span>
                      </div>
                      <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 rounded-full transition-all duration-500" style={{ width: `${(counts.normal / 50) * 100}%` }}></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-medium mb-1.5">
                        <span className="text-slate-700">SẮP HẾT HÀNG — Cần thu hái thêm</span>
                        <span className="font-bold text-slate-900">{counts.risk}/50</span>
                      </div>
                      <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-amber-500 rounded-full transition-all duration-500" style={{ width: `${Math.max(4, (counts.risk / 50) * 100)}%` }}></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-medium mb-1.5">
                        <span className="text-slate-700">CẢNH BÁO — Tỷ lệ hoàn đơn cao</span>
                        <span className="font-bold text-slate-900">{counts.critical}/50</span>
                      </div>
                      <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-red-500 rounded-full transition-all duration-500" style={{ width: `${Math.max(3, (counts.critical / 50) * 100)}%` }}></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-medium mb-1.5">
                        <span className="text-slate-700">NGỪNG BÁN — Đã hết lô</span>
                        <span className="font-bold text-slate-900">{counts.offline}/50</span>
                      </div>
                      <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-slate-400 rounded-full transition-all duration-500" style={{ width: `${Math.max(2, (counts.offline / 50) * 100)}%` }}></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Cột phải: Cảnh báo gần đây */}
                <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h2 className="text-base font-bold text-slate-900">Cảnh báo gần đây</h2>
                      <p className="text-xs text-slate-500 mt-0.5">Các lô nông sản cần chú ý ngay.</p>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-red-50 text-red-600 text-xs font-bold">
                      {alertsList.length}
                    </span>
                  </div>

                  <div className="space-y-3 flex-1">
                    {alertsList.map(item => (
                      <div
                        key={item.id}
                        className={`p-3.5 rounded-xl border ${
                          item.status === 'CRITICAL'
                            ? 'bg-red-50/50 border-red-200'
                            : 'bg-amber-50/50 border-amber-200'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div
                            className={`p-2 rounded-lg shrink-0 ${
                              item.status === 'CRITICAL'
                                ? 'bg-red-100 text-red-600'
                                : 'bg-amber-100 text-amber-600'
                            }`}
                          >
                            <AlertTriangle className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-sm font-bold text-slate-900 truncate">{item.name}</div>
                            <div className="text-xs text-slate-500 mt-0.5">{item.origin}</div>
                            <div className="mt-2">
                              {item.status === 'CRITICAL' ? (
                                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-red-100 text-red-700">
                                  ● Hoàn đơn cao ({item.returnRate}%)
                                </span>
                              ) : (
                                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-100 text-amber-700">
                                  ● Sắp hết hàng (còn {item.stock} thùng)
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => setTelegramModalOpen(true)}
                    className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Mô phỏng gửi cảnh báo Telegram
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 2. TRANG GIÁM SÁT GIAN HÀNG & SẢN PHẨM */}
          {activeTab === 'products' && (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
              <div className="p-4 sm:p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Tìm tên nông sản, mã SKU, vùng trồng..."
                    className="w-full pl-9 pr-4 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  />
                </div>
                <select
                  value={channelFilter}
                  onChange={(e) => setChannelFilter(e.target.value)}
                  className="px-3.5 py-2 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                >
                  <option value="ALL">Tất cả kênh bán</option>
                  <option value="TikTok Shop">TikTok Shop</option>
                  <option value="Shopee">Shopee</option>
                  <option value="Postmart/Buudien.vn">Postmart/Buudien.vn</option>
                </select>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-slate-500 text-[11px] uppercase tracking-wider border-b border-slate-200">
                      <th className="py-3.5 px-4 font-bold">Mã SKU / Nông sản</th>
                      <th className="py-3.5 px-4 font-bold">Kênh bán</th>
                      <th className="py-3.5 px-4 font-bold">Giá bán</th>
                      <th className="py-3.5 px-4 font-bold">Tồn kho</th>
                      <th className="py-3.5 px-4 font-bold">Trạng thái</th>
                      <th className="py-3.5 px-4 font-bold text-right">Truy xuất nguồn gốc</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {filteredProducts.map(item => (
                      <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-3.5 px-4">
                          <div className="font-bold text-slate-900">{item.name}</div>
                          <div className="text-xs text-slate-500">{item.sku} • {item.origin}</div>
                        </td>
                        <td className="py-3.5 px-4 text-slate-700 font-medium">{item.channel}</td>
                        <td className="py-3.5 px-4 font-semibold text-slate-900">{formatVND(item.price)}</td>
                        <td className="py-3.5 px-4">
                          <span className="font-bold text-slate-900">{item.stock}</span>
                          <span className="text-xs text-slate-400"> / {item.maxStock} thùng</span>
                        </td>
                        <td className="py-3.5 px-4">{renderStatusBadge(item.status)}</td>
                        <td className="py-3.5 px-4 text-right">
                          <button
                            onClick={() => setQrModalProduct(item)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-semibold transition-colors"
                          >
                            <QrCode className="w-3.5 h-3.5" />
                            Xem mã QR
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 3. TRANG KÊNH BÁN HÀNG */}
          {activeTab === 'channels' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { name: 'TikTok Shop', color: 'border-t-slate-900', revenue: 89400000, orders: 412, cr: '8.4%', note: 'Kênh livestream chủ lực, traffic tự nhiên cao' },
                { name: 'Shopee', color: 'border-t-orange-500', revenue: 42150000, orders: 215, cr: '5.9%', note: 'Phù hợp bán combo và săn voucher freeship' },
                { name: 'Postmart/Buudien.vn', color: 'border-t-blue-600', revenue: 17100000, orders: 74, cr: '4.2%', note: 'Liên kết mạng lưới vận chuyển bưu chính toàn quốc' }
              ].map(ch => (
                <div key={ch.name} className={`bg-white rounded-2xl border border-slate-200 border-t-4 ${ch.color} p-6 shadow-xs`}>
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-slate-900">{ch.name}</h3>
                    <Store className="w-5 h-5 text-slate-400" />
                  </div>
                  <p className="text-xs text-slate-500 mt-1">{ch.note}</p>
                  <div className="mt-5 space-y-3 pt-4 border-t border-slate-100">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Doanh thu phiên:</span>
                      <span className="font-bold text-slate-900">{formatVND(ch.revenue)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Tổng đơn hàng:</span>
                      <span className="font-bold text-slate-900">{ch.orders} đơn</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Tỷ lệ chuyển đổi (CR):</span>
                      <span className="font-bold text-emerald-600">{ch.cr}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 4. TRANG CẢNH BÁO */}
          {activeTab === 'alerts' && (
            <div className="space-y-4">
              <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-base font-bold text-slate-900">Trung tâm cảnh báo tự động (Telegram Bot)</h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Hệ thống tự động bắn tin nhắn qua Bot Telegram khi tồn kho xuống dưới 10 thùng hoặc tỷ lệ hoàn đơn vượt 5%.
                  </p>
                </div>
                <button
                  onClick={() => setTelegramModalOpen(true)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold shadow-sm shrink-0"
                >
                  <Send className="w-4 h-4" />
                  Mô phỏng gửi cảnh báo Telegram
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {alertsList.map(item => (
                  <div key={item.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-base font-bold text-slate-900">{item.name}</div>
                        <div className="text-xs text-slate-500 mt-0.5">{item.sku} • {item.origin}</div>
                      </div>
                      {renderStatusBadge(item.status)}
                    </div>
                    <div className="mt-4 p-3 rounded-xl bg-slate-50 text-xs text-slate-700 space-y-1.5 border border-slate-100">
                      <div><strong>Kênh bán:</strong> {item.channel}</div>
                      <div><strong>Tồn kho hiện tại:</strong> {item.stock} / {item.maxStock} thùng</div>
                      <div><strong>Tỷ lệ hoàn đơn:</strong> {item.returnRate}%</div>
                      <div><strong>Khuyến nghị AI:</strong> {item.aiRecommendation}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 5. TRANG DỮ LIỆU ĐƠN HÀNG NHẬN ĐƯỢC */}
          {activeTab === 'orders' && (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
              <div className="p-4 sm:p-5 border-b border-slate-200 flex items-center justify-between">
                <div className="text-sm font-bold text-slate-900">
                  Luồng đơn hàng Livestream thời gian thực ({orders.length} đơn gần nhất)
                </div>
                <div className="text-xs text-slate-500 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  Cập nhật lần cuối: {lastUpdated.toLocaleTimeString('vi-VN', { hour12: false })}
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-slate-500 text-[11px] uppercase tracking-wider border-b border-slate-200">
                      <th className="py-3 px-4 font-bold">Mã đơn</th>
                      <th className="py-3 px-4 font-bold">Sản phẩm</th>
                      <th className="py-3 px-4 font-bold">Khách hàng</th>
                      <th className="py-3 px-4 font-bold">Kênh bán</th>
                      <th className="py-3 px-4 font-bold">Số lượng</th>
                      <th className="py-3 px-4 font-bold">Tổng tiền</th>
                      <th className="py-3 px-4 font-bold">Trạng thái</th>
                      <th className="py-3 px-4 font-bold text-right">Thời gian</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {orders.map(o => (
                      <tr key={o.id} className="hover:bg-slate-50/70 transition-colors">
                        <td className="py-3 px-4 font-mono text-xs font-bold text-blue-700">{o.id}</td>
                        <td className="py-3 px-4 font-medium text-slate-900">{o.product}</td>
                        <td className="py-3 px-4 text-slate-600">{o.customer}</td>
                        <td className="py-3 px-4 text-slate-600">{o.channel}</td>
                        <td className="py-3 px-4 font-semibold text-slate-900">x{o.qty}</td>
                        <td className="py-3 px-4 font-semibold text-slate-900">{formatVND(o.total)}</td>
                        <td className="py-3 px-4">{renderOrderStatus(o.status)}</td>
                        <td className="py-3 px-4 text-right font-mono text-xs text-slate-500">{o.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 6. TRANG PHÂN TÍCH AI */}
          {activeTab === 'ai' && (
            <div className="space-y-4">
              <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
                <h2 className="text-base font-bold text-slate-900">Mô hình dự đoán Random Forest (RF) — Hiệu suất tiêu thụ</h2>
                <p className="text-xs text-slate-500 mt-1">
                  Đánh giá xác suất "Cháy hàng trong 2 giờ tới" và "Rủi ro hoàn đơn" dựa trên tốc độ chốt đơn livestream hiện tại.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {products.map(item => (
                  <div key={item.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div>
                        <h3 className="font-bold text-slate-900 text-sm">{item.name}</h3>
                        <p className="text-xs text-slate-500">{item.sku} • Tồn: {item.stock} thùng</p>
                      </div>
                      <BrainCircuit className="w-4 h-4 text-blue-600 shrink-0" />
                    </div>

                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-slate-600">Xác suất cháy hàng trong 2h tới</span>
                          <span className="font-bold text-slate-900">{item.aiSelloutProb}%</span>
                        </div>
                        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${item.aiSelloutProb > 80 ? 'bg-amber-500' : 'bg-blue-600'}`}
                            style={{ width: `${item.aiSelloutProb}%` }}
                          />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-slate-600">Xác suất rủi ro hoàn đơn</span>
                          <span className="font-bold text-slate-900">{item.aiReturnRisk}%</span>
                        </div>
                        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${item.aiReturnRisk > 50 ? 'bg-red-500' : 'bg-emerald-500'}`}
                            style={{ width: `${item.aiReturnRisk}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 p-2.5 rounded-lg bg-blue-50/70 border border-blue-100 text-xs text-blue-900">
                      <strong>Khuyến nghị AI:</strong> {item.aiRecommendation}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* MODAL XEM MÃ QR TRUY XUẤT NGUỒN GỐC */}
      {qrModalProduct && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-200 relative">
            <button
              onClick={() => setQrModalProduct(null)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-bold text-slate-900">Mã QR truy xuất nguồn gốc</h3>
            <p className="text-xs text-slate-500 mt-0.5">Quét mã để kiểm tra nhật ký vùng trồng & chứng nhận</p>

            <div className="my-5 flex justify-center">
              <FakeQRCode code={qrModalProduct.sku} />
            </div>

            <div className="space-y-2.5 text-sm bg-slate-50 rounded-xl p-4 border border-slate-100">
              <div className="font-bold text-slate-900 text-base">{qrModalProduct.name}</div>
              <div className="flex items-center gap-2 text-slate-600 text-xs">
                <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
                <span>{qrModalProduct.origin}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600 text-xs">
                <Calendar className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Ngày thu hoạch: <strong>{qrModalProduct.harvestDate}</strong></span>
              </div>
              <div className="flex items-center gap-2 text-slate-600 text-xs">
                <Award className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Chứng nhận: <strong>{qrModalProduct.certification}</strong></span>
              </div>
            </div>

            <button
              onClick={() => setQrModalProduct(null)}
              className="mt-4 w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold"
            >
              Đóng
            </button>
          </div>
        </div>
      )}

      {/* MODAL PREVIEW TIN NHẮN TELEGRAM BOT */}
      {telegramModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-xl border border-slate-200 relative">
            <button
              onClick={() => setTelegramModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="mb-3">
              <div className="text-sm font-bold text-slate-900">Agri Digital Safety Bot</div>
              <div className="text-xs text-slate-400">bot • Telegram Alert Preview</div>
            </div>

            <div className="space-y-3 max-h-[65vh] overflow-y-auto pr-1">
              <div className="bg-[#effdde] border border-emerald-200 rounded-xl p-4 text-xs text-slate-800 space-y-1 font-sans shadow-xs">
                <div className="font-bold text-center text-amber-700 mb-2">
                  ⚠️ ⚠️ ⚠️ CẢNH BÁO SẮP HẾT HÀNG ⚠️ ⚠️ ⚠️
                </div>
                <p>Phát hiện 2 lô nông sản sắp cháy hàng trong phiên Livestream.</p>
                <p className="mt-2 font-bold">🟡 SẢN PHẨM RISK #1</p>
                <p>Mã SKU: VAI-THIEU-5KG</p>
                <p>Tên: Vải thiều Lục Ngạn (Loại 1)</p>
                <p>Tồn kho còn lại: <strong>8 thùng</strong></p>
                <p>Xác suất cháy hàng (2h): <strong>94.2%</strong></p>
                <p className="mt-2 font-bold">🟡 SẢN PHẨM RISK #2</p>
                <p>Mã SKU: MAT-ONG-1L</p>
                <p>Tên: Mật ong rừng Sơn La</p>
                <p>Tồn kho còn lại: <strong>6 thùng</strong></p>
                <p>Xác suất cháy hàng (2h): <strong>96.5%</strong></p>
                <div className="text-[10px] text-slate-500 text-right pt-1">
                  {currentTime.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>

              <div className="bg-[#effdde] border border-red-200 rounded-xl p-4 text-xs text-slate-800 space-y-1 font-sans shadow-xs">
                <div className="font-bold text-center text-red-600 mb-2">
                  🚨 🚨 🚨 CẢNH BÁO ĐƠN HỦY BẤT THƯỜNG 🚨 🚨 🚨
                </div>
                <p>Phát hiện 1 lô nông sản có tỷ lệ hoàn đơn vượt ngưỡng 5%.</p>
                <p className="mt-2 font-bold">🔴 SẢN PHẨM CRITICAL #1</p>
                <p>Mã SKU: CAM-CP-3KG</p>
                <p>Tên: Cam Cao Phong Hòa Bình</p>
                <p>Tỷ lệ hoàn đơn: <strong>9.5%</strong></p>
                <p>Xác suất rủi ro AI: <strong>88.4%</strong></p>
                <p>Khuyến nghị: Kiểm tra đóng gói & đơn vị vận chuyển.</p>
              </div>
            </div>

            <button
              onClick={() => setTelegramModalOpen(false)}
              className="mt-4 w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold"
            >
              Đóng xem trước
            </button>
          </div>
        </div>
      )}
    </div>
  );
}