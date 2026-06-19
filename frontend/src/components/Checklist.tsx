import { useState, useEffect } from 'react';
import { getChecklist, addChecklistItem, updateChecklistItem, deleteChecklistItem } from '../api/trips';
import { useTheme } from '../context/ThemeContext';

interface ChecklistItem {
    id: number;
    text: string;
    is_checked: boolean;
}

interface ChecklistProps {
    tripId: number;
}

export const Checklist = ({ tripId }: ChecklistProps) => {
    const { theme } = useTheme();
    const [items, setItems] = useState<ChecklistItem[]>([]);
    const [newItem, setNewItem] = useState('');
    const [loading, setLoading] = useState(true);

    const loadItems = async () => {
        setLoading(true);
        try {
            const data = await getChecklist(tripId);
            setItems(data);
        } catch (err) {
            console.error('Ошибка загрузки чек-листа:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadItems();
    }, [tripId]);

    const addItem = async () => {
        if (!newItem.trim()) return;
        try {
            const newItemData = await addChecklistItem(tripId, newItem.trim());
            setItems([...items, newItemData]);
            setNewItem('');
        } catch (err) {
            console.error('Ошибка добавления пункта:', err);
        }
    };

    const toggleItem = async (id: number, currentChecked: boolean) => {
        try {
            const updated = await updateChecklistItem(id, !currentChecked);
            setItems(items.map(item => item.id === id ? updated : item));
        } catch (err) {
            console.error('Ошибка обновления:', err);
        }
    };

    const removeItem = async (id: number) => {
        try {
            await deleteChecklistItem(id);
            setItems(items.filter(item => item.id !== id));
        } catch (err) {
            console.error('Ошибка удаления:', err);
        }
    };

    const isDark = theme === 'dark';
    const style = {
        container: {
            backgroundColor: isDark ? '#2d2d3a' : '#f8f9fa',
            borderRadius: '12px',
            padding: '15px',
            marginTop: '12px',
            border: `1px solid ${isDark ? '#444' : '#ddd'}`,
        },
        input: {
            padding: '6px 10px',
            borderRadius: '8px',
            border: `1px solid ${isDark ? '#555' : '#ccc'}`,
            backgroundColor: isDark ? '#1a1a2e' : 'white',
            color: isDark ? '#e0e0e0' : '#333',
            flex: 1,
        },
        button: {
            backgroundColor: '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            padding: '6px 14px',
            cursor: 'pointer',
            fontSize: '13px',
        },
        deleteBtn: {
            backgroundColor: 'transparent',
            color: isDark ? '#aaa' : '#888',
            border: 'none',
            cursor: 'pointer',
            fontSize: '14px',
            marginLeft: '6px',
        },
        itemText: (checked: boolean) => ({
            textDecoration: checked ? 'line-through' : 'none',
            color: checked ? (isDark ? '#777' : '#999') : (isDark ? '#e0e0e0' : '#333'),
            cursor: 'pointer',
            flex: 1,
        }),
    };

    if (loading) return <div style={{ color: isDark ? '#888' : '#aaa', fontSize: '14px' }}>Загрузка чек-листа...</div>;

    return (
        <div style={style.container}>
            <div style={{ fontWeight: 'bold', marginBottom: '8px', color: isDark ? '#e0e0e0' : '#333' }}>
                ✅ Чек-лист
            </div>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '10px' }}>
                <input
                    type="text"
                    placeholder="Добавить пункт..."
                    value={newItem}
                    onChange={(e) => setNewItem(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && addItem()}
                    style={style.input}
                />
                <button onClick={addItem} style={style.button}>➕ Добавить</button>
            </div>
            {items.length === 0 ? (
                <div style={{ color: isDark ? '#888' : '#aaa', fontSize: '14px' }}>
                    Пунктов пока нет. Добавьте что-нибудь.
                </div>
            ) : (
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                    {items.map((item) => (
                        <li
                            key={item.id}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                padding: '4px 0',
                                borderBottom: `1px solid ${isDark ? '#444' : '#eee'}`,
                            }}
                        >
                            <div
                                style={style.itemText(item.is_checked)}
                                onClick={() => toggleItem(item.id, item.is_checked)}
                            >
                                {item.is_checked ? '✅' : '⬜'} {item.text}
                            </div>
                            <button onClick={() => removeItem(item.id)} style={style.deleteBtn}>
                                ✕
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};