import Table from '../../tables/Table/Table';
import TableHeader from '../../tables/TableHeader/TableHeader';
const ListSkeleton = ({ columns }) => {
  return (
    <Table className='hidden md:table'>
      <TableHeader columns={columns} />
      <tbody className='animate-pulse'>
        {[...Array(6)].map((_, rowIndex) => (
          <tr key={rowIndex} className='border-b border-border'>
            {columns.map((col) => (
              <td key={col.key} className={col.className}>
                {col.key === 'actions' ? (
                  <div className='flex justify-end gap-2'>
                    <div className='size-7 bg-muted rounded'></div>
                    <div className='size-7 bg-muted rounded'></div>
                  </div>
                ) : (
                  <div className='w-16 h-3 rounded bg-muted'></div>
                )}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </Table>
  );
};

export default ListSkeleton;
