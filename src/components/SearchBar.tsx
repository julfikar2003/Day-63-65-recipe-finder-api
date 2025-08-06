
const SearchBar = ({searchTerm,setSearchTerm}:any) => {
  return (
    <>
      <input type="text"
      value={searchTerm} 
      onChange={(e)=>setSearchTerm(e.target.value)}
      placeholder="Search for a recipe"
      className="p-3 border rounded-md w-full mt-5 shadow-sm focus:outline"/>
    </>
  )
}

export default SearchBar
