export default function Features() {
  const items = [
    { title: 'Fast Delivery', subtitle: 'Start from $10', icon: '🚚' },
    { title: 'Money Guarantee', subtitle: '7 Days Back', icon: '💰' },
    { title: '365 Days', subtitle: 'For free return', icon: '⏱️' },
    { title: 'Payment', subtitle: 'Secure system', icon: '💳' },
  ]
  return (
    <div className="mt-8 rounded-xl bg-white p-6 shadow">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-4 text-center sm:grid-cols-4">
        {items.map((it) => (
          <div key={it.title} className="flex items-center gap-4 px-4 py-3">
            <div className="text-2xl">{it.icon}</div>
            <div className="text-left">
              <div className="font-semibold text-gray-800">{it.title}</div>
              <div className="text-sm text-gray-500">{it.subtitle}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
