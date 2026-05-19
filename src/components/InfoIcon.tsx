interface InfoIconProps {
  tip: string
}

export default function InfoIcon({ tip }: InfoIconProps) {
  return (
    <span className="info-icon" data-tip={tip}>i</span>
  )
}