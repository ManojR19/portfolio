import React from 'react';
import {
  Nav,
  NavLink,
  NavbarContainer,
  Span,
  NavLogo,
  NavItems,
  GitHubButton,
  ButtonContainer,
  MobileIcon,
  MobileMenu,
  MobileLink,
} from './NavbarStyledComponent';

import { FaBars } from 'react-icons/fa';
import { Bio } from '../../data/constants';
import { useTheme } from 'styled-components';

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const theme = useTheme();

  return (
    <Nav>
      <NavbarContainer>
        {/* Logo */}
        <NavLogo to="/">
          <a
            style={{
              display: "flex",
              alignItems: "center",
              textDecoration: "none",
              cursor: "pointer",
            }}
          >
            <span
              style={{
                color: "#8245EC",
                fontSize: "30px",
                fontWeight: "700",
                marginRight: "4px",
              }}
            >
              {"<"}
            </span>

            <Span>
              Manoj
              <span style={{ color: "#8245EC" }}>/</span>
              Raske
            </Span>

            <span
              style={{
                color: "#8245EC",
                fontSize: "30px",
                fontWeight: "700",
                marginLeft: "4px",
              }}
            >
              {">"}
            </span>
          </a>
        </NavLogo>

        {/* Mobile Menu Icon */}
        <MobileIcon>
          <FaBars onClick={() => setIsOpen(!isOpen)} />
        </MobileIcon>

        {/* Desktop Navigation */}
        <NavItems>
          <NavLink href="#about">About</NavLink>
          <NavLink href="#skills">Skills</NavLink>
          <NavLink href="#experience">Experience</NavLink>
          <NavLink href="#projects">Projects</NavLink>
          <NavLink href="#education">Education</NavLink>
        </NavItems>

        {/* GitHub Button */}
        <ButtonContainer>
          <GitHubButton href={Bio.github} target="_blank">
            Github Profile
          </GitHubButton>
        </ButtonContainer>

        {/* Mobile Menu */}
        {isOpen && (
          <MobileMenu isOpen={isOpen}>
            <MobileLink
              href="#about"
              onClick={() => setIsOpen(false)}
            >
              About
            </MobileLink>

            <MobileLink
              href="#skills"
              onClick={() => setIsOpen(false)}
            >
              Skills
            </MobileLink>

            <MobileLink
              href="#experience"
              onClick={() => setIsOpen(false)}
            >
              Experience
            </MobileLink>

            <MobileLink
              href="#projects"
              onClick={() => setIsOpen(false)}
            >
              Projects
            </MobileLink>

            <MobileLink
              href="#education"
              onClick={() => setIsOpen(false)}
            >
              Education
            </MobileLink>

            <GitHubButton
              style={{
                padding: "10px 16px",
                background: theme.primary,
                color: "white",
                width: "max-content",
              }}
              href={Bio.github}
              target="_blank"
            >
              Github Profile
            </GitHubButton>
          </MobileMenu>
        )}
      </NavbarContainer>
    </Nav>
  );
};

export default Navbar;