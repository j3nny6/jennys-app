function About() {
  return (
    <div className="p-8">
   <h2 className="text-3xl font-bold mb-6" style={{ color: '#f3d5db' }}>About Me</h2>
  <div className="grid grid-cols-3 gap-6">
    <div className="bg-white rounded-lg shadow p-6" style={{ backgroundColor: '#efe6fa' }}>
      <h3 className="text-xl font-bold" style={{ color: '#baaacf' }}>Hobbies</h3>
      <p className="text-gray-600 mt-2"style= {{ color: '#e49bb6d3' }}> Hangout with friends</p>
    </div>
    <div className="bg-white rounded-lg shadow p-6" style={{ backgroundColor: '#efe6fa' }}>
      <h3 className="text-xl font-bold" style={{ color: '#baaacf' }}>Education</h3>
      <p className="text-gray-600 mt-2"style= {{ color: '#e49bb6d3' }}> Oakland Technical High School</p>
    </div>
    <div className="bg-white rounded-lg shadow p-6" style={{ backgroundColor: '#efe6fa' }}>
      <h3 className="text-xl font-bold" style={{ color: '#baaacf' }}>Interests</h3>
      <p className="text-gray-600 mt-2" style= {{ color: '#e49bb6d3' }} >Animals, music, travel, cooking, games</p>
    </div>
  </div>
</div>

  )
}

export default About
