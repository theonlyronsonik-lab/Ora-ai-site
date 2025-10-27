export default function handler(req, res){
  if(req.method !== 'POST') return res.status(405).json({error:'Method not allowed'})
  const { email } = req.body || {}
  if(!email) return res.status(400).json({error:'Email required'})
  // This is a placeholder: in prod you'd store to DB or send via mailer
  return res.status(200).json({message: 'Added ' + email + ' to waitlist (simulated).'})
}
