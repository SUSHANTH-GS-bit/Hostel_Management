// Fee dues, a clearly-labelled DEMO payment flow, and payment history.
import { useState } from 'react'
import { Wallet, CreditCard, Smartphone, CheckCircle2, AlertTriangle, Receipt } from 'lucide-react'
import { PageHeader, Card, StatCard } from '../../components/ui/Card'
import { Badge, SkeletonRows, EmptyState, ErrorState } from '../../components/ui/Feedback'
import { Modal } from '../../components/ui/Modal'
import Button from '../../components/ui/Button'
import { useAuth } from '../../contexts/AuthContext'
import { useToast } from '../../contexts/ToastContext'
import { useFetch } from '../../hooks/useFetch'
import { listFees, listPayments, payFeeDemo } from '../../services/feeService'
import { formatCurrency, formatDate, formatDateTime, isOverdue, titleCase } from '../../utils/format'
import { friendlyError } from '../../utils/errors'

export default function StudentFees() {
  const { profile } = useAuth()
  const toast = useToast()
  const [payFee, setPayFee] = useState(null)                   // fee chosen in the payment dialog
  const [method, setMethod] = useState('demo_upi')             // demo_upi | demo_card
  const [receipt, setReceipt] = useState(null)                 // result after paying
  const [busy, setBusy] = useState(false)

  const { data, loading, error, reload } = useFetch(async () => {
    const [fees, payments] = await Promise.all([listFees({ studentId: profile.id }), listPayments({ studentId: profile.id })])
    return { fees, payments }
  }, [profile.id])

  const pay = async () => {
    setBusy(true)
    try {
      const result = await payFeeDemo(payFee.id, method)       // DEMO payment – no real money
      setReceipt(result)                                       // show the receipt step
      toast.success('Demo payment recorded')
      reload(true)
    } catch (err) {
      toast.error(friendlyError(err))
    } finally {
      setBusy(false)
    }
  }

  const closeDialog = () => { setPayFee(null); setReceipt(null) }

  if (error) return <ErrorState message={error} onRetry={reload} />

  const pending = data?.fees.filter((f) => f.status === 'pending') || []
  const overdue = pending.filter(isOverdue)
  const paidTotal = (data?.payments || []).reduce((s, p) => s + Number(p.amount), 0)

  return (
    <>
      <PageHeader title="Fees & payments" subtitle="Your hostel dues, due dates and receipts." />

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <StatCard icon={Wallet} label="Total due" value={pending.reduce((s, f) => s + Number(f.amount), 0)} format={formatCurrency} hint={`${pending.length} unpaid`} />
        <StatCard icon={AlertTriangle} label="Overdue" value={overdue.length} color="text-rose-300" hint="past due date" />
        <StatCard icon={CheckCircle2} label="Paid so far" value={paidTotal} format={formatCurrency} color="text-emerald-300" />
      </div>

      <Card title="Dues">
        {loading ? <SkeletonRows /> : data.fees.length === 0 ? (
          <EmptyState icon={Wallet} title="No fees issued yet" message="Fees appear here once the hostel office issues them." />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="text-xs uppercase text-slate-400">
                <tr><th className="py-2">Fee</th><th>Amount</th><th>Due date</th><th>Status</th><th /></tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {data.fees.map((f) => (
                  <tr key={f.id}>
                    <td className="py-3 text-white">{f.title}</td>
                    <td>{formatCurrency(f.amount)}</td>
                    <td>{formatDate(f.due_date)}</td>
                    <td><Badge status={isOverdue(f) ? 'overdue' : f.status} /></td>
                    <td className="text-right">{f.status === 'pending' && <Button size="sm" onClick={() => setPayFee(f)}>Pay now</Button>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Card title="Payment history" className="mt-6">
        {loading ? <SkeletonRows rows={3} /> : data.payments.length === 0 ? <p className="text-sm text-slate-400">No payments yet.</p> : (
          <ul className="divide-y divide-white/5">
            {data.payments.map((p) => (
              <li key={p.id} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
                <div>
                  <p className="text-white">{p.fee?.title}</p>
                  <p className="text-xs text-slate-500">{formatDateTime(p.paid_at)} · {titleCase(p.method)} · Ref {p.transaction_ref}</p>
                </div>
                <div className="flex items-center gap-2">
                  {p.is_demo && <Badge status="pending">Demo</Badge>}
                  <span className="font-semibold text-emerald-300">{formatCurrency(p.amount)}</span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>

      {/* DEMO payment dialog */}
      <Modal open={!!payFee} onClose={closeDialog} title={receipt ? 'Payment successful' : 'Demo payment'}>
        {receipt ? (
          <div className="text-center">
            <Receipt className="mx-auto text-emerald-300" size={44} />
            <p className="mt-3 text-2xl font-bold text-white">{formatCurrency(receipt.amount)}</p>
            <p className="text-sm text-slate-400">for {payFee?.title}</p>
            <p className="mt-3 rounded-lg bg-white/5 py-2 font-mono text-sm text-brand-300">{receipt.transaction_ref}</p>
            <Button className="mt-6 w-full" onClick={closeDialog}>Done</Button>
          </div>
        ) : (
          <>
            <p className="rounded-xl border border-amber-400/30 bg-amber-400/10 p-3 text-sm text-amber-200">
              <strong>Demonstration only.</strong> No real money is charged and no card or UPI details are collected.
              This records a payment marked “DEMO” in the database.
            </p>
            <div className="mt-4 flex justify-between text-sm">
              <span className="text-slate-400">{payFee?.title}</span>
              <span className="font-semibold text-white">{formatCurrency(payFee?.amount)}</span>
            </div>
            <p className="label mt-5">Demo method</p>
            <div className="grid grid-cols-2 gap-3">
              {[{ value: 'demo_upi', label: 'UPI (demo)', icon: Smartphone }, { value: 'demo_card', label: 'Card (demo)', icon: CreditCard }].map((m) => (
                <button key={m.value} type="button" onClick={() => setMethod(m.value)}
                  className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-sm ${method === m.value ? 'border-brand-400 bg-brand-400/10 text-brand-300' : 'border-white/10 text-slate-300 hover:bg-white/5'}`}>
                  <m.icon size={16} /> {m.label}
                </button>
              ))}
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <Button variant="secondary" onClick={closeDialog}>Cancel</Button>
              <Button loading={busy} onClick={pay}>Pay {formatCurrency(payFee?.amount)} (demo)</Button>
            </div>
          </>
        )}
      </Modal>
    </>
  )
}
