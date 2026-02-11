import SceneContainer from "@/components/SceneContainer";

export default function Home() {
  return (
    <main>
      <SceneContainer>
        <mesh>
          <boxGeometry />
          <meshNormalMaterial />
        </mesh>
      </SceneContainer>
    </main>
  );
}
