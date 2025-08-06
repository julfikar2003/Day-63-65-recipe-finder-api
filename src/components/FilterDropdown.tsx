type FilterDropdownProps = {
    label: string;
    options: string[];
    selected: string;
    onChange: (value: string) => void;
}

const FilterDropdown = ({
    label,
    options,
    selected,
    onChange
}:FilterDropdownProps) => {
  return (
    <div>
     
        <label className="block text-sm mb-2">{label}</label>
        <select className='p-2 border rounded-full' value={selected} onChange={(e)=>onChange(e.target.value)} id="">
        <option value="">All</option>
        {
            options.map(opt=>(
            
            <option key={opt} value={opt}>
                {opt}
            </option>
            ))
        }
        </select>
    </div>
  )
}

export default FilterDropdown
