"use client";
import useSWRInfinite from 'swr/infinite';
import { api } from '../lib/api';
import VideoCard from './VideoCard';
import useInfiniteScroll from '../hooks/useInfiniteScroll';

const PAGE = 10;

export default function Feed() {
  const { data, size, setSize, isLoading } = useSWRInfinite(
    (index) => `/videos?limit=${PAGE}&offset=${index * PAGE}`,
    api.get,
    { revalidateOnFocus: false }
  );
  const items = (data || []).flat();
  const ref = useInfiniteScroll(() => setSize(size + 1));

  return (
    <div className="flex flex-col gap-4">
      {items.map(v => <VideoCard key={v.id} video={v} />)}
      <div ref={ref} className="py-6 text-center text-neutral-400">{isLoading ? 'Cargando…' : 'Fin'}</div>
    </div>
  );
}
