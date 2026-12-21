import { redirect } from 'next/navigation'

// The old learning dashboard. Everything it showed now lives in My Learning.
export default function ProfileLearning() {
  redirect('/my/learning')
}
