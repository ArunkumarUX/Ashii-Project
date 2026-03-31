import Image from 'next/image'

export default function FooterPeach() {
  return (
    <div
      style={{
        background: '#ffbe98',
        height: '645px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Image
        src="https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/77d8ea8b-c853-4d17-a59d-59ddefe004c6"
        alt="Ashii"
        width={714}
        height={254}
        style={{ objectFit: 'contain', maxWidth: '90%', height: 'auto' }}
      />
    </div>
  )
}
