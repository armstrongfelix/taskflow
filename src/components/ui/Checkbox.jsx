import Checkbox from '@mui/material/Checkbox';
import { MdCheckCircle, MdRadioButtonUnchecked } from 'react-icons/md';

export default function StyledCheckbox({ checked, onChange, ...props }) {
  return (
    <Checkbox
      checked={checked}
      onChange={onChange}
      icon={<MdRadioButtonUnchecked className="text-lg xs:text-xl text-gray-400 dark:text-gray-500" />}
      checkedIcon={<MdCheckCircle className="text-lg xs:text-xl text-primary-500" />}
      sx={{
        padding: '4px',
        '&.Mui-checked': {
          color: '#3b82f6',
        },
      }}
      {...props}
    />
  );
}
