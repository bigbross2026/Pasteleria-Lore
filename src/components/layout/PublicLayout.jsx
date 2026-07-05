import { Outlet } from 'react-router-dom'
import PublicNavbar from './PublicNavbar'
import Footer from './Footer'
import PhoneFrame from './PhoneFrame'
import FloatingTotalIndicator from '../order/FloatingTotalIndicator'
import OrderSummaryModal from '../order/OrderSummaryModal'
import { useOrder } from '../../context/OrderContext'

export default function PublicLayout() {
  const { summaryOpen, openSummary, closeSummary } = useOrder()

  return (
    <PhoneFrame>
      <div className="min-h-full flex flex-col theme-transition">
        <PublicNavbar />
        <main id="main-content" className="flex-1">
          <Outlet />
        </main>
        <Footer />

        <FloatingTotalIndicator onClick={openSummary} />
        <OrderSummaryModal open={summaryOpen} onClose={closeSummary} />
      </div>
    </PhoneFrame>
  )
}
