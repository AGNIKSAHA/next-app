export default async function Docs({
    params,
}:{ params: Promise<{ slug?: string[] }>; }) {
    const {slug}=await params;
    if(slug?.length===2){
        return (<div>Docs Page for {slug[0]} and {slug[1]}</div>);
    }else if(slug?.length===1){
        return (<div>Docs Page for {slug[0]}</div>);
    }
  return (
    <div>Docs</div>
  )
}
