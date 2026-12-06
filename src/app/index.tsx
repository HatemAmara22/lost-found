<<<<<<< HEAD
import { Link } from 'expo-router';
import { FlatList, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import ItemCard from '@/components/ItemCard';
import { useItems } from '@/context/ItemsContext';
export default function Index() {
const { items } = useItems();
const waiting = items.filter((item) => !item.claimed).length;
return (
<View style={styles.screen}>
<Text style={styles.count}>
{items.length} items reported · {waiting} still waiting for their owner
</Text>
<Link href="/add" asChild>
<Pressable style={styles.button}>
<Text style={styles.buttonText}>+ Report an item</Text>
</Pressable>
</Link>
<FlatList
data={items}
keyExtractor={(item) => item.id}
renderItem={({ item }) => (
<Link href={{ pathname: '/item/[id]', params: { id: item.id } }} asChild>
<Pressable>
<ItemCard title={item.title} place={item.place} claimed={item.claimed} />
</Pressable>
</Link>
)}
ItemSeparatorComponent={Separator}
ListEmptyComponent={<Text>Nothing reported yet.</Text>}
/>
<Text style={styles.footer}>Running on {Platform.OS}</Text>
=======
import ItemCard from '@/components/ItemCard';
import { Item } from '@/types';
import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
const STARTER_ITEMS: Item[] = [
{ id: '1', title: 'Blue water bottle', place: 'Library, 2nd floor' },
{ id: '2', title: 'Student card', place: 'Cafeteria' },
{ id: '3', title: 'USB-C charger', place: 'Room B12' },
];
export default function Index() {
const [items, setItems] = useState<Item[]>([]);
const [title, setTitle] = useState('');
const [place, setPlace] = useState('');
const canAdd = title.trim() !== '' && place.trim() !== '';
function addItem() {
if (!canAdd) return;
const newItem: Item = {
id: Date.now().toString(),
title: title.trim(),
place: place.trim(),
};
setItems([newItem, ...items]);
setTitle('');
setPlace('');
}
return (
<View style={styles.screen}>
<Text style={styles.count}>{items.length} items reported</Text>
<View style={styles.form}>
<TextInput
style={styles.input}
placeholder="What did you find?"
value={title}
onChangeText={setTitle}
/>
<TextInput
style={styles.input}
placeholder="Where?"
value={place}
onChangeText={setPlace}
/>
<Pressable
style={[styles.button, !canAdd && styles.buttonDisabled]}
onPress={addItem}
disabled={!canAdd}
>
<Text style={styles.buttonText}>Add item</Text>
</Pressable>
</View>
<FlatList
data={items}
keyExtractor={(item) => item.id}
renderItem={({ item }) => <ItemCard title={item.title} place={item.place} />}
ItemSeparatorComponent={Separator}
ListEmptyComponent={<Text>Nothing reported yet.</Text>}
/>
>>>>>>> acacd5bb5475d3251c53ee4e2d4c035b19275e72
</View>
);
}
function Separator() {
return <View style={styles.separator} />;
}
const styles = StyleSheet.create({
screen: {
flex: 1,
padding: 16,
backgroundColor: '#f3f4f6',
},
count: {
color: '#6b7280',
marginBottom: 12,
},
<<<<<<< HEAD
=======
form: {
gap: 8,
marginBottom: 16,
},
input: {
backgroundColor: '#ffffff',
borderWidth: 1,
borderColor: '#d1d5db',
borderRadius: 8,
padding: 12,
fontSize: 16,
},
>>>>>>> acacd5bb5475d3251c53ee4e2d4c035b19275e72
button: {
backgroundColor: '#2563eb',
borderRadius: 8,
padding: 14,
alignItems: 'center',
<<<<<<< HEAD

marginBottom: 16,
=======
},
buttonDisabled: {
opacity: 0.4,
>>>>>>> acacd5bb5475d3251c53ee4e2d4c035b19275e72
},
buttonText: {
color: '#ffffff',
fontWeight: '600',
fontSize: 16,
},
separator: {
height: 10,
},
<<<<<<< HEAD
footer: {
textAlign: 'center',
color: '#9ca3af',
paddingTop: 8,
},
=======
>>>>>>> acacd5bb5475d3251c53ee4e2d4c035b19275e72
});