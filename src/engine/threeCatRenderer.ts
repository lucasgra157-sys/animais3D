import * as THREE from 'three';
import { WobbleCatConfig } from '../types/studio';
import {
  drawAnimalFaceDetails,
  drawGlassesAccessory,
  getAnimalShapeSpec,
  INK,
  paintAnimalBoxFace,
  paintAnimalTailInsideClip,
  traceHeadBasePath,
  traceLeftEarPath,
  traceRightEarPath,
  traceTailPath,
} from './animalPainter';

function shapeFromPath(d: string, pu: number, pv: number): THREE.Shape {
  const sh = new THREE.Shape();
  const re = /([MLQCZ])([^MLQCZ]*)/g;
  const X = (x: number) => (x - 120) / 100 - pu;
  const Y = (y: number) => -(y - 212) / 100 - pv;
  let m: RegExpExecArray | null;
  while ((m = re.exec(d))) {
    const nums = m[2].trim() ? m[2].trim().split(/[\s,]+/).map(Number) : [];
    if (m[1] === 'M') sh.moveTo(X(nums[0]), Y(nums[1]));
    else if (m[1] === 'L') sh.lineTo(X(nums[0]), Y(nums[1]));
    else if (m[1] === 'Q') sh.quadraticCurveTo(X(nums[0]), Y(nums[1]), X(nums[2]), Y(nums[3]));
    else if (m[1] === 'C')
      sh.bezierCurveTo(X(nums[0]), Y(nums[1]), X(nums[2]), Y(nums[3]), X(nums[4]), Y(nums[5]));
  }
  return sh;
}

function paintBoxCanvas(cat: WobbleCatConfig): HTMLCanvasElement {
  const isManedWolf = cat.species === 'manedWolf';
  const boxW = isManedWolf ? 108 : 116;
  const boxH = isManedWolf ? 70 : 80;
  const boxX = isManedWolf ? 66 : 62;
  const boxY = isManedWolf ? 82 : 140;

  const c = document.createElement('canvas');
  c.width = boxW * 4;
  c.height = boxH * 4;
  const ctx = c.getContext('2d')!;
  const sx = c.width / boxW;
  const sy = c.height / boxH;

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, c.width, c.height);

  ctx.save();
  ctx.scale(sx, sy);
  ctx.translate(-boxX, -boxY);
  paintAnimalBoxFace(ctx, cat, 1);
  ctx.restore();

  // Ink border around box face
  ctx.strokeStyle = INK;
  ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, c.width - 10, c.height - 10);
  return c;
}

function paintTailCanvas(cat: WobbleCatConfig, vb: [number, number, number, number]): HTMLCanvasElement {
  const species = cat.species ?? 'cat';
  const scale = 6;
  const c = document.createElement('canvas');
  c.width = vb[2] * scale;
  c.height = vb[3] * scale;
  const ctx = c.getContext('2d')!;
  ctx.scale(scale, scale);
  ctx.translate(-vb[0], -vb[1]);

  traceTailPath(ctx, species);
  ctx.fillStyle = '#ffffff';
  ctx.fill();

  ctx.save();
  traceTailPath(ctx, species);
  ctx.clip();
  paintAnimalTailInsideClip(ctx, cat);
  ctx.restore();

  traceTailPath(ctx, species);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.lineJoin = 'round';
  ctx.stroke();

  return c;
}

function paintHeadCanvas(cat: WobbleCatConfig, vb: [number, number, number, number]): HTMLCanvasElement {
  const species = cat.species ?? 'cat';
  const scale = 4;
  const c = document.createElement('canvas');
  c.width = vb[2] * scale;
  c.height = vb[3] * scale;
  const ctx = c.getContext('2d')!;
  ctx.scale(scale, scale);
  ctx.translate(-vb[0], -vb[1]);

  drawAnimalFaceDetails(ctx, cat, 1, false);

  if (cat.accessory === 'glasses') {
    drawGlassesAccessory(ctx, species);
  }

  // Crisp outer ink outline around head & ears
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5;
  ctx.lineJoin = 'round';
  traceLeftEarPath(ctx, species);
  ctx.stroke();
  traceRightEarPath(ctx, species);
  ctx.stroke();
  traceHeadBasePath(ctx, species);
  ctx.stroke();

  return c;
}

function build3DAccessory(
  accessory: WobbleCatConfig['accessory'],
  species: WobbleCatConfig['species'] = 'cat'
): THREE.Group | null {
  if (accessory === 'none' || accessory === 'glasses') return null;
  const g = new THREE.Group();
  const isGiraffe = species === 'giraffe';
  const isManedWolf = species === 'manedWolf';
  const yLift = isGiraffe ? 0.68 : isManedWolf ? -0.13 : 0;

  if (accessory === 'crown') {
    const mat = new THREE.MeshPhongMaterial({
      color: 0xffd43b,
      shininess: 45,
      specular: 0xfff3b0,
    });
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.17, 0.14, 6), mat);
    base.position.set(0, 1.15 + yLift, 0.03);
    g.add(base);
    const gem = new THREE.Mesh(
      new THREE.SphereGeometry(0.045, 12, 12),
      new THREE.MeshPhongMaterial({ color: 0xf0527f, shininess: 65 })
    );
    gem.position.set(0, 1.17 + yLift, 0.2);
    g.add(gem);
  } else if (accessory === 'partyHat') {
    const cone = new THREE.Mesh(
      new THREE.ConeGeometry(0.22, 0.42, 18),
      new THREE.MeshLambertMaterial({ color: 0x38bdf8 })
    );
    cone.position.set(0, 1.28 + yLift, 0.03);
    g.add(cone);
    const pom = new THREE.Mesh(
      new THREE.SphereGeometry(0.075, 14, 14),
      new THREE.MeshLambertMaterial({ color: 0xf0527f })
    );
    pom.position.set(0, 1.5 + yLift, 0.03);
    g.add(pom);
  } else if (accessory === 'bow') {
    // Laço gigante!
    const mat = new THREE.MeshLambertMaterial({ color: 0xff3d7f });
    const xShift = isGiraffe ? -0.06 : 0;
    const left = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 12), mat);
    left.scale.set(1.3, 0.92, 0.58);
    left.position.set(0.32 + xShift, 1.2 + yLift, 0.05);
    const right = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 12), mat);
    right.scale.set(1.3, 0.92, 0.58);
    right.position.set(0.58 + xShift, 1.15 + yLift, 0.05);
    const center = new THREE.Mesh(
      new THREE.SphereGeometry(0.075, 12, 12),
      new THREE.MeshLambertMaterial({ color: 0xffd166 })
    );
    center.position.set(0.45 + xShift, 1.17 + yLift, 0.08);
    g.add(left, right, center);
  } else if (accessory === 'bowtie') {
    const mat = new THREE.MeshLambertMaterial({ color: 0x3b82f6 });
    const yPos = isGiraffe ? 0.56 : 0.1;
    const left = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.22, 4), mat);
    left.rotation.z = -Math.PI / 2;
    left.position.set(-0.14, yPos, 0.12);
    const right = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.22, 4), mat);
    right.rotation.z = Math.PI / 2;
    right.position.set(0.14, yPos, 0.12);
    const knot = new THREE.Mesh(
      new THREE.SphereGeometry(0.065, 12, 12),
      new THREE.MeshLambertMaterial({ color: 0xfde047 })
    );
    knot.position.set(0, yPos, 0.15);
    g.add(left, right, knot);
  } else if (accessory === 'scarf') {
    const redMat = new THREE.MeshLambertMaterial({ color: 0xef4444 });
    const stripeMat = new THREE.MeshLambertMaterial({ color: 0xfde047 });
    const yPos = isGiraffe ? 0.52 : 0.06;
    const wrap = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.1, 10, 24), redMat);
    wrap.rotation.x = Math.PI / 2;
    wrap.scale.set(1.1, 0.52, 1);
    wrap.position.set(0, yPos, 0.04);
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.34, 0.08), redMat);
    tail.position.set(0.24, yPos - 0.18, 0.14);
    tail.rotation.z = 0.15;
    const band = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.07, 0.09), stripeMat);
    band.position.set(0.25, yPos - 0.24, 0.14);
    band.rotation.z = 0.15;
    g.add(wrap, tail, band);
  } else if (accessory === 'santaHat') {
    const redMat = new THREE.MeshLambertMaterial({ color: 0xdc2626 });
    const whiteMat = new THREE.MeshLambertMaterial({ color: 0xffffff });
    const brim = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.08, 10, 20), whiteMat);
    brim.rotation.x = Math.PI / 2;
    brim.position.set(0, 1.07 + yLift, 0.04);
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.44, 18), redMat);
    cone.position.set(0.06, 1.28 + yLift, 0.04);
    cone.rotation.z = -0.24;
    const pom = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 12), whiteMat);
    pom.position.set(0.18, 1.48 + yLift, 0.04);
    g.add(brim, cone, pom);
  } else if (accessory === 'beeAntennae') {
    const stemMat = new THREE.MeshLambertMaterial({ color: 0x2b2330 });
    const tipMat = new THREE.MeshPhongMaterial({ color: 0xfacc15, shininess: 40 });
    for (const dir of [-1, 1]) {
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.32, 8), stemMat);
      stem.position.set(dir * 0.2, 1.2 + yLift, 0.04);
      stem.rotation.z = -dir * 0.35;
      const tip = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 12), tipMat);
      tip.position.set(dir * 0.27, 1.35 + yLift, 0.04);
      g.add(stem, tip);
    }
  } else if (accessory === 'wings') {
    const wingMat = new THREE.MeshPhongMaterial({
      color: 0xe0f2fe,
      emissive: 0xbae6fd,
      emissiveIntensity: 0.25,
      shininess: 60,
    });
    for (const dir of [-1, 1]) {
      const wing = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 12), wingMat);
      wing.scale.set(1.2, 0.72, 0.2);
      wing.position.set(dir * 0.72, 0.56, -0.25);
      wing.rotation.z = dir * 0.35;
      g.add(wing);
    }
  } else if (accessory === 'starClip') {
    const star = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.11, 0),
      new THREE.MeshPhongMaterial({ color: 0xfbbf24, shininess: 50, specular: 0xfff3b0 })
    );
    star.position.set(isGiraffe ? 0.36 : 0.46, 1.14 + yLift, 0.05);
    g.add(star);
  }

  return g;
}

function makeCardMesh(
  d: string,
  vb: [number, number, number, number],
  pu: number,
  pv: number,
  depth: number,
  tex: THREE.CanvasTexture
): THREE.Mesh {
  const geo = new THREE.ExtrudeGeometry(shapeFromPath(d, pu, pv), {
    depth,
    bevelEnabled: false,
    curveSegments: 18,
  });

  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    const sx = (pos.getX(i) + pu) * 100 + 120;
    const sy = -(pos.getY(i) + pv) * 100 + 212;
    uv.setXY(i, (sx - vb[0]) / vb[2], 1 - (sy - vb[1]) / vb[3]);
  }
  uv.needsUpdate = true;

  const g0 = geo.groups[0];
  const g1 = geo.groups[1];
  const half = g0.count / 2;
  geo.clearGroups();
  geo.addGroup(0, half, 0);
  geo.addGroup(half, half, 1);
  geo.addGroup(g1.start, g1.count, 2);

  const mats = [
    new THREE.MeshLambertMaterial({ color: 0xffffff }),
    new THREE.MeshLambertMaterial({ map: tex, alphaTest: 0.3 }),
    new THREE.MeshLambertMaterial({ color: 0x3b3340 }),
  ];

  return new THREE.Mesh(geo, mats);
}

interface CachedCatModel {
  group: THREE.Group;
  headPivot: THREE.Group;
  tailPivot: THREE.Group;
}

class ThreeCatEngine {
  private renderer: THREE.WebGLRenderer | null = null;
  private scene: THREE.Scene | null = null;
  private camera: THREE.PerspectiveCamera | null = null;
  private stage: THREE.Group | null = null;
  private cache = new Map<string, CachedCatModel>();
  private maxAniso = 1;
  private failed = false;

  private ensureInit(): boolean {
    if (this.failed) return false;
    if (this.renderer) return true;

    try {
      const isSoftwareGl = (() => {
        const gl = document.createElement('canvas').getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      })();

      const renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        preserveDrawingBuffer: true,
        powerPreference: 'high-performance',
      });
      renderer.setSize(760, 760, false);
      renderer.setPixelRatio(1);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.NoToneMapping;
      renderer.toneMappingExposure = 1.0;
      this.maxAniso = Math.min(4, renderer.capabilities.getMaxAnisotropy());

      const scene = new THREE.Scene();

      const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 40);
      camera.position.set(0, 1.18, 4.75);
      camera.lookAt(0, 0.82, 0);

      // Neutral white lighting calibrated to PI so front paper colors match 2D exactly
      scene.add(new THREE.AmbientLight(0xffffff, Math.PI * 0.78));
      const key = new THREE.DirectionalLight(0xffffff, Math.PI * 0.25);
      key.position.set(1.6, 2.5, 4.8);
      scene.add(key);

      const stage = new THREE.Group();
      scene.add(stage);

      // Soft contact shadow disc
      const sc = document.createElement('canvas');
      sc.width = 128;
      sc.height = 128;
      const sx = sc.getContext('2d')!;
      const gr = sx.createRadialGradient(64, 64, 6, 64, 64, 60);
      gr.addColorStop(0, 'rgba(55, 28, 22, 0.38)');
      gr.addColorStop(1, 'rgba(55, 28, 22, 0)');
      sx.fillStyle = gr;
      sx.fillRect(0, 0, 128, 128);
      const shadowTex = new THREE.CanvasTexture(sc);
      shadowTex.colorSpace = THREE.SRGBColorSpace;
      const shadow = new THREE.Mesh(
        new THREE.PlaneGeometry(2.5, 1.75),
        new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })
      );
      shadow.rotation.x = -Math.PI / 2;
      shadow.position.y = -0.09;
      stage.add(shadow);

      this.renderer = renderer;
      this.scene = scene;
      this.camera = camera;
      this.stage = stage;
      return true;
    } catch {
      this.failed = true;
      return false;
    }
  }

  private disposeCached(entry: CachedCatModel) {
    if (!this.stage) return;
    entry.group.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        mesh.geometry.dispose();
        const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        mats.forEach((m) => {
          const std = m as THREE.MeshStandardMaterial;
          if (std.map) std.map.dispose();
          m.dispose();
        });
      }
    });
    this.stage.remove(entry.group);
  }

  private getOrBuildCat(cat: WobbleCatConfig): CachedCatModel | null {
    if (!this.stage) return null;
    const species = cat.species ?? 'cat';
    const key = JSON.stringify([
      species,
      cat.pattern,
      cat.c1,
      cat.c2,
      cat.tail,
      cat.accessory,
      Boolean(cat.isGolden),
    ]);

    for (const [k, v] of this.cache.entries()) {
      v.group.visible = k === key;
    }

    const existing = this.cache.get(key);
    if (existing) {
      return existing;
    }

    // Evict oldest if cache exceeds 18 models
    if (this.cache.size >= 18) {
      const oldestKey = this.cache.keys().next().value;
      if (oldestKey !== undefined) {
        const old = this.cache.get(oldestKey);
        if (old) this.disposeCached(old);
        this.cache.delete(oldestKey);
      }
    }

    const spec = getAnimalShapeSpec(species);
    const model = new THREE.Group();

    const makeTex = (canvasEl: HTMLCanvasElement) => {
      const tex = new THREE.CanvasTexture(canvasEl);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = this.maxAniso;
      tex.needsUpdate = true;
      return tex;
    };

    const isManedWolf = species === 'manedWolf';

    // 1. Box body (+ 4 long slender legs for Lobo-Guará)
    const boxTex = makeTex(paintBoxCanvas(cat));
    const boxMat = new THREE.MeshLambertMaterial({ map: boxTex });
    const box = new THREE.Mesh(
      isManedWolf ? new THREE.BoxGeometry(1.08, 0.7, 0.56) : new THREE.BoxGeometry(1.16, 0.8, 0.55),
      boxMat
    );
    box.position.set(0, isManedWolf ? 0.95 : 0.32, 0);

    if (isManedWolf) {
      const upperLegMat = new THREE.MeshLambertMaterial({
        color: new THREE.Color(cat.isGolden ? '#fbbf24' : cat.c1 || '#ea580c'),
      });
      const lowerLegMat = new THREE.MeshLambertMaterial({
        color: new THREE.Color(cat.isGolden ? '#92400e' : cat.c2 || '#292129'),
      });
      const upperGeo = new THREE.BoxGeometry(0.115, 0.22, 0.115);
      const lowerGeo = new THREE.BoxGeometry(0.1, 0.5, 0.1);
      const pawGeo = new THREE.BoxGeometry(0.13, 0.06, 0.16);

      for (const lz of [0.17, -0.17]) {
        const xOffset = lz > 0 ? 0.41 : 0.31;
        for (const lx of [-xOffset, xOffset]) {
          const upper = new THREE.Mesh(upperGeo, upperLegMat);
          upper.position.set(lx, 0.53, lz);

          const lower = new THREE.Mesh(lowerGeo, lowerLegMat);
          lower.position.set(lx, 0.17, lz);

          const paw = new THREE.Mesh(pawGeo, lowerLegMat);
          paw.position.set(lx, -0.05, lz + 0.025);

          model.add(upper, lower, paw);
        }
      }
    }

    // 2. Tail (breed-specific 3D silhouette & painted markings)
    const tailAnchorY = isManedWolf ? 108 : 158;
    const tp: [number, number] = [(121 - 120) / 100, -(tailAnchorY - 212) / 100];
    const tailTex = makeTex(paintTailCanvas(cat, spec.tailVb));
    const tail = makeCardMesh(spec.tailSvgPath, spec.tailVb, tp[0], tp[1], 0.055, tailTex);
    tail.position.z = isManedWolf ? -0.31 : -0.3;
    const tailPivot = new THREE.Group();
    tailPivot.position.set(tp[0], tp[1], 0);
    tailPivot.add(tail);

    // 3. Head + 3D accessory (breed-specific 3D silhouette & face)
    const headPv = isManedWolf ? 0.64 : 0;
    const headTex = makeTex(paintHeadCanvas(cat, spec.headVb));
    const head = makeCardMesh(spec.headSvgPath, spec.headVb, 0, headPv, 0.065, headTex);
    const headPivot = new THREE.Group();
    headPivot.position.set(0, headPv, isManedWolf ? 0.29 : 0.28);
    headPivot.add(head);

    const acc3D = build3DAccessory(cat.accessory, species);
    if (acc3D) headPivot.add(acc3D);

    model.add(box, tailPivot, headPivot);
    this.stage.add(model);

    const created: CachedCatModel = { group: model, headPivot, tailPivot };
    this.cache.set(key, created);
    return created;
  }

  public render(
    cat: WobbleCatConfig,
    rotYRad: number,
    rotXRad: number,
    headAngleDeg: number,
    tailAngleDeg: number
  ): HTMLCanvasElement | null {
    if (!this.ensureInit() || !this.renderer || !this.scene || !this.camera || !this.stage) {
      return null;
    }
    const built = this.getOrBuildCat(cat);
    if (!built) return null;

    const isTall = cat.species === 'giraffe' || cat.species === 'manedWolf';
    this.camera.position.set(0, isTall ? 1.32 : 1.18, isTall ? 5.45 : 4.75);
    this.camera.lookAt(0, isTall ? 1.02 : 0.82, 0);

    built.headPivot.rotation.z = (-headAngleDeg * Math.PI) / 180;
    built.tailPivot.rotation.z = (-tailAngleDeg * Math.PI) / 180;
    built.tailPivot.scale.x =
      cat.species === 'butterfly' ? 1 - Math.min(0.14, Math.abs(tailAngleDeg) * 0.008) : 1;
    this.stage.rotation.y = rotYRad;
    this.stage.rotation.x = rotXRad;

    this.renderer.render(this.scene, this.camera);
    return this.renderer.domElement;
  }
}

export const threeCatEngine = new ThreeCatEngine();
