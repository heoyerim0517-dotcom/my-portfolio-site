import BrushOutlinedIcon from '@mui/icons-material/BrushOutlined';
import DesignServicesOutlinedIcon from '@mui/icons-material/DesignServicesOutlined';
import LayersOutlinedIcon from '@mui/icons-material/LayersOutlined';
import PaletteOutlinedIcon from '@mui/icons-material/PaletteOutlined';
import WebOutlinedIcon from '@mui/icons-material/WebOutlined';

/**
 * 스킬 데이터의 iconKey 와 MUI 아이콘 연결표
 */
const SKILL_ICONS = {
  design: DesignServicesOutlinedIcon,
  brush: BrushOutlinedIcon,
  palette: PaletteOutlinedIcon,
  web: WebOutlinedIcon,
  layers: LayersOutlinedIcon,
};

/**
 * SkillIcon 컴포넌트 (iconKey 에 맞는 MUI 아이콘을 보여준다)
 *
 * Props:
 * @param {string} iconKey - 아이콘 종류 (design | brush | palette | web | layers) [Required]
 * @param {object} sx - 아이콘에 적용할 추가 스타일 [Optional]
 *
 * Example usage:
 * <SkillIcon iconKey="brush" sx={ { fontSize: 28 } } />
 */
function SkillIcon({ iconKey, sx }) {
  const Icon = SKILL_ICONS[iconKey] ?? DesignServicesOutlinedIcon;

  return <Icon sx={ sx } />;
}

export default SkillIcon;
