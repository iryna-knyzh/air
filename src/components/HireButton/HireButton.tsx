import styles from './HireButton.module.scss';

type Props = {
  onClick?: () => void;
};

export const HireButton = ({ onClick }: Props) => (
  <button type="button" className={styles.hire} onClick={onClick}>
    Hire us
  </button>
);
